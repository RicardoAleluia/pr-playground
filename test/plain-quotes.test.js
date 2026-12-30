import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/plain-quotes.js';

test('plain-quotes', () => {
  assert.equal(run(['“it’s”']), '"it\'s"');
});
