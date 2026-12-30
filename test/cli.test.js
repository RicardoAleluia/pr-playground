import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const bin = fileURLToPath(new URL('../bin/mini.js', import.meta.url));
const mini = (...args) => spawnSync(process.execPath, [bin, ...args], { encoding: 'utf8' });

test('runs a command', () => {
  assert.equal(mini('upper', 'abc').stdout, 'ABC\n');
});

test('help lists commands', () => {
  assert.match(mini('help').stdout, /upper/);
});

test('unknown command fails', () => {
  const result = mini('nope');
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Unknown command: nope/);
});
