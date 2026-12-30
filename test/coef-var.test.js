import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/coef-var.js';

test('coef-var', () => {
  assert.equal(run(['2', '4', '4', '4', '5', '5', '7', '9']), '40%');
});

test('coef-var rejects bad input', () => {
  assert.throws(() => run(['-1', '1']));
});
