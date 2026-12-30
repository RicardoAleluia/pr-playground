import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/fnv1a.js';

test('fnv1a', () => {
  assert.equal(run(['a']), 'e40c292c');
  assert.equal(run(['foobar']), 'bf9cf968');
});
