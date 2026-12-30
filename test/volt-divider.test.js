import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/volt-divider.js';

test('volt-divider', () => {
  assert.equal(run(['9', '1000', '2000']), '6');
});

test('volt-divider rejects bad input', () => {
  assert.throws(() => run(['9', '1000']));
});
