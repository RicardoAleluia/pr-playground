import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/stairs.js';

test('stairs', () => {
  assert.equal(run(['abc']), 'a\nab\nabc');
});
