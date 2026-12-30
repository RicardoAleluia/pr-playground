import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/escape-speed.js';

test('escape-speed', () => {
  assert.equal(run(['5.972e24', '6371']), '11.19');
});

test('escape-speed rejects bad input', () => {
  assert.throws(() => run(['5.972e24']));
});
