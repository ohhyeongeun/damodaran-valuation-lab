import { test } from 'vitest';
import { execFileSync } from 'node:child_process';

test('ScanValue model, imports and cash-flow specification', () => {
  execFileSync(process.execPath, ['--test', 'scripts/check-scanvalue.mjs'], {
    stdio: 'inherit',
  });
}, 30000);
