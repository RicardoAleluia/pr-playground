import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/led-resistor.js';

test('led-resistor', () => {
  assert.equal(run(['5', '2', '20']), '150');
});

test('led-resistor rejects bad input', () => {
  assert.throws(() => run(['2', '5', '20']));
});
