/**
 * Pro items aren't in the npm package (it ships only free items), so their install code
 * first copies the item into the project with the CLI and a license key, then imports
 * the copied file instead of `morpcons/<pack>/<name>`.
 */
export function proSnippet(code: string, opts: { dir: string; name: string; registryName: string; lang: string }): string {
  const { dir, name, registryName, lang } = opts;
  const localPath = `@/lib/morpcons/${dir}/${name}`;
  const body = code.split(`'morpcons/${dir}/${name}'`).join(`'${localPath}'`);
  const steps = ['Pro: copy it into your project first (needs your license key):', `MORPCONS_LICENSE_KEY=… npx morpcons add ${registryName}`];
  const note = lang === 'react' ? steps.map((s, i) => `// ${i ? '  ' : ''}${s}`).join('\n') : `<!-- ${steps[0]}\n       ${steps[1]} -->`;
  return `${note}\n${body}`;
}
