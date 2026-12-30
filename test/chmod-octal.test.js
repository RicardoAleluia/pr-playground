import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/chmod-octal.js';

test('chmod-octal', () => {
  assert.equal(run(['rwxr-xr-x']), '755');
  assert.equal(run(['-rw-r--r--']), '644');
});

test('chmod-octal rejects bad input', () => {
  assert.throws(() => run(['rwx']));
});
