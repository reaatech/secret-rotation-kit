import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdir, mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const scratch = process.env.RUNNER_TEMP ?? path.resolve(root, '..', '.work');
await mkdir(scratch, { recursive: true });
const temporary = await mkdtemp(path.join(scratch, 'secret-rotation-packed-'));
const packages = [
  '@reaatech/secret-rotation-core',
  '@reaatech/secret-rotation-observability',
  '@reaatech/secret-rotation-provider-aws',
  '@reaatech/secret-rotation-provider-gcp',
  '@reaatech/secret-rotation-provider-vault',
  '@reaatech/secret-rotation-provider-vercel',
  '@reaatech/secret-rotation-sidecar',
  '@reaatech/secret-rotation-types',
];
const run = (command, args, options = {}) =>
  execFileSync(command, args, { encoding: 'utf8', ...options });

try {
  for (const name of packages) {
    run('pnpm', ['--filter', name, 'pack', '--pack-destination', temporary], {
      cwd: root,
      stdio: 'inherit',
    });
  }
  const archives = (await readdir(temporary))
    .filter((file) => file.endsWith('.tgz'))
    .map((file) => path.join(temporary, file));
  assert.equal(archives.length, packages.length);

  const consumer = path.join(temporary, 'consumer');
  await mkdir(consumer);
  await writeFile(
    path.join(consumer, 'package.json'),
    JSON.stringify({ private: true, type: 'module' }),
  );
  run('npm', ['install', '--ignore-scripts', '--no-audit', '--no-fund', ...archives], {
    cwd: consumer,
    stdio: 'inherit',
  });

  await writeFile(
    path.join(consumer, 'esm.mjs'),
    `import assert from 'node:assert/strict';
const names = ${JSON.stringify(packages)};
const modules = await Promise.all(names.map((name) => import(name)));
assert.equal(modules.length, 8);
for (const module of modules) assert.equal(Object.keys(module).length > 0, true);
assert.equal(modules[0].validateSecretName('database-password').valid, true);
assert.equal(typeof modules[0].RotationManager, 'function');
assert.equal(typeof modules[1].MetricsService, 'function');
assert.equal(typeof modules[2].AWSProvider, 'function');
assert.equal(typeof modules[3].GCPProvider, 'function');
assert.equal(typeof modules[4].VaultProvider, 'function');
assert.equal(typeof modules[5].VercelProvider, 'function');
assert.equal(typeof modules[6].SidecarServer, 'function');
console.log('esm ok');
`,
  );
  run('node', ['esm.mjs'], { cwd: consumer, stdio: 'inherit' });

  await writeFile(
    path.join(consumer, 'cjs.cjs'),
    `const assert = require('node:assert/strict');
const names = ${JSON.stringify(packages)};
const modules = names.map((name) => require(name));
assert.equal(modules.length, 8);
for (const module of modules) assert.equal(Object.keys(module).length > 0, true);
assert.equal(typeof modules[0].RotationManager, 'function');
assert.equal(typeof modules[6].SidecarServer, 'function');
assert.equal(typeof modules[7].createProvider, 'function');
console.log('cjs ok');
`,
  );
  run('node', ['cjs.cjs'], { cwd: consumer, stdio: 'inherit' });

  await writeFile(
    path.join(consumer, 'types.ts'),
    `import { RotationManager, validateSecretName } from '@reaatech/secret-rotation-core';
import { MetricsService } from '@reaatech/secret-rotation-observability';
import { SidecarServer, type SidecarOptions } from '@reaatech/secret-rotation-sidecar';
import type { SecretProvider } from '@reaatech/secret-rotation-types';
const provider = null as unknown as SecretProvider;
const manager = new RotationManager({ providerInstance: provider });
const options: SidecarOptions = { manager, host: '127.0.0.1', authToken: 'token', allowedHosts: ['secrets.example.com'], requestsPerMinute: 100 };
void options; void SidecarServer; void MetricsService; void validateSecretName;
`,
  );
  run(
    'pnpm',
    [
      'exec',
      'tsc',
      '--ignoreConfig',
      '--noEmit',
      '--strict',
      '--skipLibCheck',
      '--module',
      'nodenext',
      '--moduleResolution',
      'nodenext',
      '--target',
      'es2022',
      path.join(consumer, 'types.ts'),
    ],
    { cwd: root, stdio: 'inherit' },
  );

  const binary = await readFile(
    path.join(consumer, 'node_modules', '@reaatech', 'secret-rotation-sidecar', 'dist', 'bin.js'),
    'utf8',
  );
  assert(binary.startsWith('#!/usr/bin/env node'));
  console.log('types and CLI artifact ok');
  console.log('Packed packages verified.');
} finally {
  await rm(temporary, { recursive: true, force: true });
}
