import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/headline.js';

test('headline', () => {
  assert.equal(run(['the', 'lord', 'of', 'the', 'rings']), 'The Lord of the Rings');
});
