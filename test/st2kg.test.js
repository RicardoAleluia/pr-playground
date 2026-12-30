import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/st2kg.js';

test('st2kg', () => {
  assert.equal(run(['10']), '63.5029');
});

test('st2kg rejects bad input', () => {
  assert.throws(() => run(['a']));
});
