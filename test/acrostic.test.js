import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/acrostic.js';

test('acrostic', () => {
  assert.equal(run(['never', 'eat', 'soggy', 'waffles']), 'nesw');
});
