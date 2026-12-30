import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/net-price.js';

test('net-price', () => {
  assert.equal(run(['123', '23']), '100.00');
});

test('net-price rejects bad input', () => {
  assert.throws(() => run(['123']));
});
