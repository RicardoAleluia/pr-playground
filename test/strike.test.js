import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/strike.js';

test('strike', () => {
  assert.equal(run(['no']), 'n\u0336o\u0336');
});
