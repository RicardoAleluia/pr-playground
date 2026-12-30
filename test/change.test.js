import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/change.js';

test('change', () => {
  assert.equal(run(['13.80']), '1 x €10\n1 x €2\n1 x €1\n1 x 50c\n1 x 20c\n1 x 10c');
});

test('change rejects bad input', () => {
  assert.throws(() => run(['0']));
});
