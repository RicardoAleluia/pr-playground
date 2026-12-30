import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/hashtags.js';

test('hashtags', () => {
  assert.equal(run(['I love #node and #cafés!']), '#node #cafés');
  assert.equal(run(['nothing', 'here']), 'none');
});
