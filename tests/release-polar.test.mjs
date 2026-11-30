import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import test from 'node:test';
import { publishRelease } from '../scripts/release-polar.mjs';

const organizationId = '11111111-1111-4111-8111-111111111111';
const benefitId = '22222222-2222-4222-8222-222222222222';
const fileId = '33333333-3333-4333-8333-333333333333';
const olderFile = '44444444-4444-4444-8444-444444444444';
const archivedFile = '55555555-5555-4555-8555-555555555555';
const newAttachment = '66666666-6666-4666-8666-666666666666';
const benefitPath = `/v1/benefits/${benefitId}`;
const release = {
  server: 'sandbox',
  token: 'test-token',
  organizationId,
  benefitId,
  version: '0.4.0',
  filename: 'morpcons-full-0.4.0.zip',
  archive: Buffer.from('MorpCons archive'),
};
const checksum = bytes => createHash('sha256').update(bytes).digest('base64');
const uploaded = {
  id: fileId,
  service: 'downloadable',
  name: release.filename,
  size: release.archive.length,
  checksum_sha256_base64: checksum(release.archive),
  is_uploaded: true,
};
const benefit = files => ({
  type: 'downloadables',
  organization_id: organizationId,
  properties: { files, archived: { [archivedFile]: true } },
});

function mockPolar(steps) {
  const send = async (url, { method, headers, body }) => {
    const next = steps.shift();
    assert.ok(next, `Unexpected ${method} ${url}`);
    const { origin, pathname } = new URL(url);
    assert.equal(method, next.method ?? 'GET');
    assert.equal(pathname, next.path);
    if (method === 'PUT') {
      assert.equal(origin, 'https://storage.example');
      assert.equal(new Headers(headers).has('authorization'), false);
      assert.deepEqual(body, release.archive);
      return new Response(null, { status: next.status ?? 200, headers: { etag: '"test-etag"' } });
    }
    assert.equal(origin, 'https://sandbox-api.polar.sh');
    assert.equal(headers.Authorization, 'Bearer test-token');
    if (next.body) next.body(JSON.parse(body));
    return Response.json(next.result);
  };
  return send;
}

const list = items => ({ path: '/v1/files/', result: { items, pagination: { max_page: 1 } } });

test('release uploads and finalizes the bytes before adding them to the existing benefit', async () => {
  const steps = [
    { path: benefitPath, result: benefit([olderFile, archivedFile]) },
    list([]),
    { method: 'POST', path: '/v1/files/', result: {
      id: fileId,
      upload: { id: 'upload-id', path: 'file-path', parts: [{
        number: 1, chunk_start: 0, chunk_end: release.archive.length, url: 'https://storage.example/part',
      }] },
    }, body: body => {
      assert.equal(body.name, release.filename);
      assert.equal(body.version, release.version);
      assert.equal(body.checksum_sha256_base64, checksum(release.archive));
      assert.deepEqual(body.upload.parts, [{
        number: 1, chunk_start: 0, chunk_end: release.archive.length,
        checksum_sha256_base64: checksum(release.archive),
      }]);
    } },
    { method: 'PUT', path: '/part' },
    { method: 'POST', path: `/v1/files/${fileId}/uploaded`, result: uploaded, body: body => {
      assert.deepEqual(body, { id: 'upload-id', path: 'file-path', parts: [{
        number: 1, checksum_etag: '"test-etag"', checksum_sha256_base64: checksum(release.archive),
      }] });
    } },
    { path: benefitPath, result: benefit([olderFile, archivedFile, newAttachment]) },
    { method: 'PATCH', path: benefitPath, result: {}, body: body => {
      assert.deepEqual(body, { type: 'downloadables', properties: {
        files: [olderFile, archivedFile, newAttachment, fileId], archived: { [archivedFile]: true },
      } });
    } },
    { path: benefitPath, result: benefit([olderFile, archivedFile, newAttachment, fileId]) },
  ];
  assert.deepEqual(await publishRelease(release, mockPolar(steps)), { alreadyAttached: false });
  assert.equal(steps.length, 0);
});

test('repeating an attached release does not upload or update anything', async () => {
  const current = { path: benefitPath, result: benefit([olderFile, fileId]) };
  const steps = [current, list([uploaded]), current];
  assert.deepEqual(await publishRelease(release, mockPolar(steps)), { alreadyAttached: true });
  assert.equal(steps.length, 0);
});

test('a different archive for an attached version requires a version bump', async () => {
  const steps = [
    { path: benefitPath, result: benefit([fileId]) },
    list([{ ...uploaded, checksum_sha256_base64: 'different' }]),
  ];
  await assert.rejects(publishRelease(release, mockPolar(steps)), /Bump the MorpCons version/);
  assert.equal(steps.length, 0);
});
