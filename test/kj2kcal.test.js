import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/kj2kcal.js';

test('kj2kcal', () => {
  assert.equal(run(['418.4']), '100');
});

test('kj2kcal rejects bad input', () => {
  assert.throws(() => run(['a']));
});
