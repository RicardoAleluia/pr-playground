import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/json-escape.js';

test('json-escape', () => {
  assert.equal(run(['say "hi"\n']), 'say \\"hi\\"\\n');
});
