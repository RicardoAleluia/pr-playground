import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/keypad.js';

test('keypad', () => {
  assert.equal(run(['1-800-flowers']), '1-800-3569377');
});
