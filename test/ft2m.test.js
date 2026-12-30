import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/ft2m.js';

test('ft2m', () => {
  assert.equal(run(['6']), '1.83');
});

test('ft2m rejects bad input', () => {
  assert.throws(() => run(['x']));
});
