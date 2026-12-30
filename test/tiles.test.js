import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/tiles.js';

test('tiles', () => {
  assert.equal(run(['10', '50', '50']), '44');
  assert.equal(run(['10', '50', '50', '0']), '40');
});

test('tiles rejects bad input', () => {
  assert.throws(() => run(['10', '50']));
});
