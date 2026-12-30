import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/k2f.js';

test('k2f', () => {
  assert.equal(run(['273.15']), '32');
});

test('k2f rejects bad input', () => {
  assert.throws(() => run(['a']));
});
