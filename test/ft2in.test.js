import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/ft2in.js';

test('ft2in', () => {
  assert.equal(run(['5.5']), '66');
});

test('ft2in rejects bad input', () => {
  assert.throws(() => run(['a']));
});
