import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/pace.js';

test('pace', () => {
  assert.equal(run(['10', '52']), '5:12 /km');
});

test('pace rejects bad input', () => {
  assert.throws(() => run(['10']));
});
