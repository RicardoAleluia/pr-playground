import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/polygon-area.js';

test('polygon-area', () => {
  assert.equal(run(['4', '3']), '9');
  assert.equal(run(['6', '1']), '2.5981');
});

test('polygon-area rejects bad input', () => {
  assert.throws(() => run(['2', '1']));
});
