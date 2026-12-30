import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/unit-price.js';

test('unit-price', () => {
  assert.equal(run(['2.50/500', '4/1000']), '4/1000: 0.004\n2.50/500: 0.005');
});

test('unit-price rejects bad input', () => {
  assert.throws(() => run(['2.50']));
});
