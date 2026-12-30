import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/ha2acre.js';

test('ha2acre', () => {
  assert.equal(run(['1']), '2.4711');
});

test('ha2acre rejects bad input', () => {
  assert.throws(() => run(['a']));
});
