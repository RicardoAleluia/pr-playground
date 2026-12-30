import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/half-birthday.js';

test('half-birthday', () => {
  assert.equal(run(['2000-01-15']), '07-15');
  assert.equal(run(['2000-08-31']), '02-28');
});

test('half-birthday rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
