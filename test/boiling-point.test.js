import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/boiling-point.js';

test('boiling-point', () => {
  assert.equal(run(['0']), '100.0');
  assert.equal(run(['2000']), '93.4');
});

test('boiling-point rejects bad input', () => {
  assert.throws(() => run(['20000']));
});
