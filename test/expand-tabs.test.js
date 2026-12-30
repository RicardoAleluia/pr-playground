import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/expand-tabs.js';

test('expand-tabs', () => {
  assert.equal(run(['4', 'a\tbc\td']), 'a   bc  d');
});

test('expand-tabs rejects bad input', () => {
  assert.throws(() => run(['0', 'a']));
});
