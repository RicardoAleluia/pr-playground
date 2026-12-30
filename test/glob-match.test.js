import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/glob-match.js';

test('glob-match', () => {
  assert.equal(run(['*.js', 'index.js']), 'yes');
  assert.equal(run(['?.js', 'index.js']), 'no');
});

test('glob-match rejects bad input', () => {
  assert.throws(() => run([]));
});
