import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
const output = mkdtempSync(join(tmpdir(), 'pi-footer-fast-mode-'));
let status = 1;
try {
  const compile = spawnSync(
    'node',
    [
      'node_modules/typescript/bin/tsc',
      '--ignoreConfig',
      '--target',
      'ES2022',
      '--module',
      'CommonJS',
      '--moduleResolution',
      'Node',
      '--ignoreDeprecations',
      '6.0',
      '--skipLibCheck',
      '--esModuleInterop',
      '--outDir',
      output,
      'scripts/verify-fast-mode.ts',
      'extensions/fast-mode.ts',
    ],
    { stdio: 'inherit' },
  );
  status = compile.status ?? 1;
  if (!status)
    status =
      spawnSync('node', [join(output, 'scripts/verify-fast-mode.js')], {
        stdio: 'inherit',
        env: { ...process.env, NODE_PATH: resolve('node_modules') },
      }).status ?? 1;
} finally {
  rmSync(output, { recursive: true, force: true });
}
process.exitCode = status;
