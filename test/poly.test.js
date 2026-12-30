import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/poly.js';

test('poly', () => {
  assert.equal(run(['2', '1', '0', '-3']), '1');
});

test('poly rejects bad input', () => {
  assert.throws(() => run(['2']));
  assert.throws(() => run(['a', '1']));
});
