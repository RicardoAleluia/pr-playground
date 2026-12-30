import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/ftlb2nm.js';

test('ftlb2nm', () => {
  assert.equal(run(['100']), '135.5818');
});

test('ftlb2nm rejects bad input', () => {
  assert.throws(() => run(['a']));
});
