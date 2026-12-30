import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/avg-speed.js';

test('avg-speed', () => {
  assert.equal(run(['150', '1:30']), '100');
});

test('avg-speed rejects bad input', () => {
  assert.throws(() => run(['150', '0:00']));
  assert.throws(() => run(['150']));
});
