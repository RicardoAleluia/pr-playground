import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/avg-price.js';

test('avg-price', () => {
  assert.equal(run(['10@30', '5@15']), '25');
});

test('avg-price rejects bad input', () => {
  assert.throws(() => run(['10']));
});
