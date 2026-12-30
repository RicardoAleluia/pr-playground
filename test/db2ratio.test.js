import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/db2ratio.js';

test('db2ratio', () => {
  assert.equal(run(['30']), '1000');
  assert.equal(run(['-10']), '0.1');
});

test('db2ratio rejects bad input', () => {
  assert.throws(() => run(['a']));
});
