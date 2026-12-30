import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/unique-chars.js';

test('unique-chars', () => {
  assert.equal(run(['mississippi']), 'misp');
});
