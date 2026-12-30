import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/l2gal.js';

test('l2gal', () => {
  assert.equal(run(['10']), '2.64');
});

test('l2gal rejects bad input', () => {
  assert.throws(() => run(['x']));
});
