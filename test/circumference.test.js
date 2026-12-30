import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/circumference.js';

test('circumference', () => {
  assert.equal(run(['1']), '6.2832');
});

test('circumference rejects bad input', () => {
  assert.throws(() => run(['0']));
});
