import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/clap.js';

test('clap', () => {
  assert.equal(run(['read', 'the', 'docs']), 'read 👏 the 👏 docs');
});
