import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/concrete.js';

test('concrete', () => {
  assert.equal(run(['2', '2', '10', '25']), '39');
});

test('concrete rejects bad input', () => {
  assert.throws(() => run(['2', '2', '10']));
});
