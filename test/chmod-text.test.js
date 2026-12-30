import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/chmod-text.js';

test('chmod-text', () => {
  assert.equal(run(['755']), 'rwxr-xr-x');
});

test('chmod-text rejects bad input', () => {
  assert.throws(() => run(['888']));
});
