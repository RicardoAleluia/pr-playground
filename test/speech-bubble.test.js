import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/speech-bubble.js';

test('speech-bubble', () => {
  assert.equal(run(['hi']), ' ____\n( hi )\n ----\n  \\');
});
