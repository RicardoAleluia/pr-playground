import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/kw2cv.js';

test('kw2cv', () => {
  assert.equal(run(['100']), '135.9622');
});

test('kw2cv rejects bad input', () => {
  assert.throws(() => run(['a']));
});
