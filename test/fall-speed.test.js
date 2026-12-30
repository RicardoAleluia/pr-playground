import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/fall-speed.js';

test('fall-speed', () => {
  assert.equal(run(['20']), '19.8057');
});

test('fall-speed rejects bad input', () => {
  assert.throws(() => run(['0']));
});
