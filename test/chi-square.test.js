import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/chi-square.js';

test('chi-square', () => {
  assert.equal(run(['40,60', '50,50']), '4');
});

test('chi-square rejects bad input', () => {
  assert.throws(() => run(['40,60', '50']));
});
