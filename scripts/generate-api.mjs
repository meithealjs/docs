import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { resolve, join } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const source = resolve(process.env.MEITHEAL_SOURCE_DIR ?? join(root, '.meitheal-source'));
const ref = process.env.MEITHEAL_SOURCE_REF;
const out = join(root, 'content', 'api');
const repo = 'https://github.com/William-McGonagle/meitheal.git';

function run(command, args, cwd = root) {
  execFileSync(command, args, { cwd, stdio: 'inherit' });
}

if (!process.env.MEITHEAL_SOURCE_DIR) {
  rmSync(source, { recursive: true, force: true });
  run('git', ['clone', '--depth', '1', repo, source]);
  if (ref) {
    run('git', ['fetch', '--depth', '1', 'origin', ref], source);
    run('git', ['checkout', '--detach', 'FETCH_HEAD'], source);
  }
}

if (!existsSync(join(source, 'packages'))) {
  throw new Error(`Meitheal source is missing packages/: ${source}`);
}

run('pnpm', ['dlx', 'pnpm@9.15.0', 'install', '--frozen-lockfile', '--ignore-scripts'], source);
run('pnpm', ['dlx', 'pnpm@9.15.0', '-r', '--filter', './packages/*', 'run', 'build'], source);
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const packages = readdirSync(join(source, 'packages'), { withFileTypes: true })
  .filter((item) => item.isDirectory())
  .map((item) => item.name)
  .filter((name) => existsSync(join(source, 'packages', name, 'src', 'index.ts')))
  .sort();

if (packages.length === 0) throw new Error('No public package entry points found.');

for (const name of packages) {
  const entry = join(source, 'packages', name, 'src', 'index.ts');
  const tsconfig = join(source, 'packages', name, 'tsconfig.json');
  const target = join(out, name);
  const args = [
    'exec', 'typedoc',
    '--plugin', 'typedoc-plugin-markdown',
    '--entryPoints', entry,
    '--out', target,
    '--readme', 'none',
    '--name', `@meitheal/${name}`,
    '--entryFileName', 'index',
    '--fileExtension', '.mdx',
    '--sanitizeComments',
    '--excludeInternal',
    '--excludePrivate',
    '--excludeProtected'
  ];
  if (existsSync(tsconfig)) args.push('--tsconfig', tsconfig);
  run('pnpm', args);
  if (!existsSync(join(target, 'index.mdx'))) {
    throw new Error(`TypeDoc did not generate an index for @meitheal/${name}`);
  }
}

let commit = 'local checkout';
try {
  commit = execFileSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: source, encoding: 'utf8' }).trim();
} catch {
  // Local source directories do not need Git metadata.
}

writeFileSync(join(out, 'index.mdx'), [
  '# API reference',
  '',
  `Generated from Meitheal source commit \`${commit}\` with TypeDoc and the source JSDoc comments.`,
  '',
  ...packages.map((name) => `- [\`@meitheal/${name}\`](/docs/api/${name})`),
  ''
].join('\n'));

writeFileSync(join(out, '_meta.js'), `export default ${JSON.stringify({
  index: 'Overview',
  ...Object.fromEntries(packages.map((name) => [name, `@meitheal/${name}`]))
}, null, 2)};\n`);

console.log(`Generated API pages for ${packages.length} packages from ${commit}.`);
