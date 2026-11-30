import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdir, mkdtemp, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { unzipSync, zipSync } from 'fflate';
import { VERSION } from '../packages/morpcons/src/core.js';
import { POLAR_BASES } from '../src/lib/server/polar-client.js';

const script = fileURLToPath(import.meta.url);
const root = resolve(dirname(script), '..');
const partSize = 10_000_000;
const uuid = /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i;

function sha256(bytes) {
  return createHash('sha256').update(bytes).digest('base64');
}

async function buildArchive(destination) {
  const staging = await mkdtemp(join(tmpdir(), 'morpcons-pack-'));
  try {
    const npm = process.env.npm_execpath;
    if (!npm) throw new Error('Run this command with npm run release:polar.');
    const packed = spawnSync(process.execPath, [
      npm, 'pack', '--workspace', 'morpcons', '--ignore-scripts', '--json', '--pack-destination', staging,
    ], { cwd: root, encoding: 'utf8' });
    if (packed.error || packed.status !== 0) {
      throw new Error('npm pack failed. Run npm pack --workspace morpcons --dry-run to diagnose it.');
    }
    const [pkg] = JSON.parse(packed.stdout);
    if (pkg?.name !== 'morpcons' || pkg.version !== VERSION || pkg.filename !== `morpcons-${VERSION}.tgz`) {
      throw new Error('MorpCons package and runtime versions must match. Use npm run version:set.');
    }
    const tarball = await readFile(join(staging, pkg.filename));
    const existing = await readFile(destination).catch(error => {
      if (error.code !== 'ENOENT') throw error;
    });
    if (existing) {
      const contents = unzipSync(existing);
      if (Object.keys(contents).length === 1 && contents[pkg.filename] && tarball.equals(contents[pkg.filename])) {
        return existing;
      }
    }
    return zipSync({ [pkg.filename]: tarball }, { level: 0, mtime: new Date(2000, 0, 1) });
  } finally {
    await rm(staging, { recursive: true, force: true });
  }
}

async function uploadArchive(request, send, { organizationId, filename, version, archive, checksum }) {
  const parts = [];
  for (let start = 0; start < archive.length; start += partSize) {
    const end = Math.min(start + partSize, archive.length);
    parts.push({
      number: parts.length + 1,
      chunk_start: start,
      chunk_end: end,
      checksum_sha256_base64: sha256(archive.subarray(start, end)),
    });
  }
  const file = await request('/v1/files/', 'POST', {
    name: filename,
    mime_type: 'application/zip',
    size: archive.length,
    service: 'downloadable',
    organization_id: organizationId,
    version,
    checksum_sha256_base64: checksum,
    upload: { parts },
  });
  const upload = file.upload;
  if (!uuid.test(file.id) || !upload?.id || !upload.path || upload.parts?.length !== parts.length) {
    throw new Error('Polar returned incomplete upload instructions.');
  }

  const completed = [];
  for (const [index, expected] of parts.entries()) {
    const part = upload.parts[index];
    if (part.number !== expected.number || part.chunk_start !== expected.chunk_start ||
        part.chunk_end !== expected.chunk_end || !part.url?.startsWith('https://')) {
      throw new Error('Polar returned unexpected upload part instructions.');
    }
    const response = await send(part.url, {
      method: 'PUT',
      headers: part.headers,
      body: archive.subarray(expected.chunk_start, expected.chunk_end),
      redirect: 'error',
      signal: AbortSignal.timeout(120_000),
    }).catch(() => { throw new Error(`File upload part ${part.number} failed to connect.`); });
    const etag = response.headers.get('etag');
    if (!response.ok || !etag) {
      throw new Error(`File upload part ${part.number} failed (HTTP ${response.status} or missing ETag).`);
    }
    completed.push({
      number: part.number,
      checksum_etag: etag,
      checksum_sha256_base64: expected.checksum_sha256_base64,
    });
  }
  return request(`/v1/files/${file.id}/uploaded`, 'POST', { id: upload.id, path: upload.path, parts: completed });
}

export async function publishRelease({ server, token, organizationId, benefitId, version, filename, archive }, send = fetch) {
  const base = POLAR_BASES[server];
  const benefitPath = `/v1/benefits/${benefitId}`;
  const checksum = sha256(archive);
  async function request(path, method = 'GET', body) {
    const headers = { Authorization: `Bearer ${token}`, Accept: 'application/json' };
    if (body) headers['Content-Type'] = 'application/json';
    const response = await send(base + path, {
      method,
      headers,
      body: body && JSON.stringify(body),
      redirect: 'error',
      signal: AbortSignal.timeout(30_000),
    }).catch(() => { throw new Error(`Could not reach Polar (${method} ${path}).`); });
    if (!response.ok) throw new Error(`Polar returned HTTP ${response.status} for ${method} ${path}.`);
    return response.json();
  }
  async function readBenefit() {
    const benefit = await request(benefitPath);
    if (benefit.type !== 'downloadables' || benefit.organization_id !== organizationId ||
        benefit.is_deleted || !Array.isArray(benefit.properties?.files)) {
      throw new Error('POLAR_DOWNLOAD_BENEFIT_ID must identify a File Downloads benefit in this organization.');
    }
    return benefit.properties;
  }

  const initial = await readBenefit();
  const matches = [];
  let page = 1;
  let pageCount;
  do {
    const query = new URLSearchParams({ organization_id: organizationId, limit: '100', page: String(page) });
    const result = await request(`/v1/files/?${query}`);
    matches.push(...result.items.filter(file => file.service === 'downloadable' && file.name === filename && file.is_uploaded));
    pageCount = result.pagination.max_page;
    page += 1;
  } while (page <= pageCount);

  const sameArchive = file => file.size === archive.length && file.checksum_sha256_base64 === checksum && !file.flagged_malicious_at;
  const attached = matches.filter(file => initial.files.includes(file.id));
  if (attached.some(file => !sameArchive(file))) {
    throw new Error(`${filename} is already attached with different contents. Bump the MorpCons version before publishing.`);
  }
  const existing = attached.find(sameArchive) || matches.find(sameArchive);
  const file = existing ?? await uploadArchive(request, send, { organizationId, filename, version, archive, checksum });
  if (!uuid.test(file.id) || !file.is_uploaded || !sameArchive(file)) {
    throw new Error('Polar did not confirm that the uploaded file matches the release archive.');
  }

  // Re-read after uploading so files added during the upload are included.
  const current = await readBenefit();
  if (current.archived?.[file.id]) {
    throw new Error(`${filename} is archived in this benefit. Unarchive it in Polar to make it available again.`);
  }
  if (!current.files.includes(file.id)) {
    await request(benefitPath, 'PATCH', {
      type: 'downloadables',
      properties: { files: [...current.files, file.id], archived: current.archived ?? {} },
    });
    const verified = await readBenefit();
    if (!verified.files.includes(file.id) || verified.archived?.[file.id]) {
      throw new Error('Polar did not confirm the release was added to the download benefit.');
    }
  }
  return { alreadyAttached: current.files.includes(file.id) };
}

async function main() {
  const { values } = parseArgs({ options: { 'dry-run': { type: 'boolean' } } });
  try {
    process.loadEnvFile(join(root, '.env'));
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  const server = (process.env.POLAR_SERVER || 'sandbox').trim();
  if (!Object.hasOwn(POLAR_BASES, server)) throw new Error('POLAR_SERVER must be sandbox or production.');
  const token = process.env.POLAR_RELEASE_ACCESS_TOKEN?.trim();
  const organizationId = process.env.POLAR_ORGANIZATION_ID?.trim();
  const benefitId = process.env.POLAR_DOWNLOAD_BENEFIT_ID?.trim();
  if (!values['dry-run'] && (!token || !uuid.test(organizationId) || !uuid.test(benefitId))) {
    throw new Error('Set POLAR_RELEASE_ACCESS_TOKEN, POLAR_ORGANIZATION_ID and POLAR_DOWNLOAD_BENEFIT_ID.');
  }

  const filename = `morpcons-full-${VERSION}.zip`;
  const destination = join(root, 'release', 'private', filename);
  const archive = await buildArchive(destination);
  console.log(`Prepared ${filename} (${archive.length} bytes) for Polar ${server}.`);
  if (values['dry-run']) {
    console.log('Dry run complete. No files or Polar settings were changed.');
    return;
  }

  const { alreadyAttached } = await publishRelease({ server, token, organizationId, benefitId, version: VERSION, filename, archive });
  await mkdir(dirname(destination), { recursive: true });
  const staging = await mkdtemp(join(dirname(destination), '.polar-'));
  try {
    const staged = join(staging, basename(destination));
    await writeFile(staged, archive);
    await rename(staged, destination);
  } finally {
    await rm(staging, { recursive: true, force: true });
  }
  console.log(alreadyAttached ? 'This release is already attached in Polar.' : 'Release attached to the Polar File Downloads benefit.');
  console.log(`Archive saved to release/private/${filename}.`);
}

if (process.argv[1] && resolve(process.argv[1]) === script) {
  main().catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
