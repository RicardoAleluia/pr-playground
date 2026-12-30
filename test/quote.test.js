import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/quote.js';

test('quote', () => {
  assert.equal(run(['say "hi"']), '"say \\"hi\\""');
});
