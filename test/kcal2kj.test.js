import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/kcal2kj.js';

test('kcal2kj', () => {
  assert.equal(run(['100']), '418.4');
});

test('kcal2kj rejects bad input', () => {
  assert.throws(() => run(['a']));
});
