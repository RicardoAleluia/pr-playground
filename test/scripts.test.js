import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/scripts.js';

test('scripts', () => {
  assert.equal(run(['hello мир 世界']), 'Latin Cyrillic Han');
  assert.equal(run(['123']), 'none');
});
