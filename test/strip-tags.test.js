import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/strip-tags.js';

test('strip-tags', () => {
  assert.equal(run(['<p>Hi <b>you</b></p>']), 'Hi you');
  assert.equal(run(['1 < 2']), '1 < 2');
});
