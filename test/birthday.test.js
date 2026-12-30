import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/birthday.js';

test('birthday', () => {
  assert.equal(run(['23']), '50.73%');
  assert.equal(run(['1']), '0.00%');
  assert.equal(run(['400']), '100.00%');
});

test('birthday rejects bad input', () => {
  assert.throws(() => run(['0']));
});
