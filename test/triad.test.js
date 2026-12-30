import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/triad.js';

test('triad', () => {
  assert.equal(run(['#ff0000']), '#00ff00 #0000ff');
});

test('triad rejects bad input', () => {
  assert.throws(() => run(['red']));
});
