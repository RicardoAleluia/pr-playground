import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/sigmoid.js';

test('sigmoid', () => {
  assert.equal(run(['0']), '0.5');
  assert.equal(run(['2']), '0.8808');
});

test('sigmoid rejects bad input', () => {
  assert.throws(() => run(['a']));
});
