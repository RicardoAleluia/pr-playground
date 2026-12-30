import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/is-url.js';

test('is-url', () => {
  assert.equal(run(['https://example.com/a']), 'yes');
  assert.equal(run(['example.com']), 'no');
});
