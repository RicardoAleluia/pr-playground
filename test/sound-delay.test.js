import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/sound-delay.js';

test('sound-delay', () => {
  assert.equal(run(['10']), '3.43');
});

test('sound-delay rejects bad input', () => {
  assert.throws(() => run(['0']));
});
