import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/box.js';

test('box', () => {
  assert.equal(run(['hi']), '+----+\n| hi |\n+----+');
});
