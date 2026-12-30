import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/pizza.js';

test('pizza', () => {
  assert.equal(run(['30/9.50', '40/14']), '40/14');
});

test('pizza rejects bad input', () => {
  assert.throws(() => run(['30']));
});
