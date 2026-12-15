import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';

test('publish the pinned public configuration without shadowing the Savour project site', () => {
  execFileSync(process.execPath, ['scripts/build-site.mjs']);
  assert.equal(existsSync('dist/savour'), false);
  const config = readFileSync('dist/data/savour.json');
  assert.equal(createHash('sha256').update(config).digest('base64'), 'gaGB6pDkN85HCvBqz1E/kUtjazL+d+pEU4V6drwSJEs=');
  assert.deepEqual(Object.keys(JSON.parse(config)), ['syncUrl']);
});
