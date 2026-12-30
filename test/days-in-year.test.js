import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/days-in-year.js';

test('days-in-year', () => {
  assert.equal(run(['2024']), '366');
  assert.equal(run(['1900']), '365');
});

test('days-in-year rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
