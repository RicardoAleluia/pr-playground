import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/avg-word.js';

test('avg-word', () => {
  assert.equal(run(['one', 'three']), '4');
  assert.equal(run(['a', 'bc', 'de']), '1.67');
});

test('avg-word rejects bad input', () => {
  assert.throws(() => run([]));
});
