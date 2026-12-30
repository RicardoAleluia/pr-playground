import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/dilution.js';

test('dilution', () => {
  assert.equal(run(['10', '2', '500']), '100');
});

test('dilution rejects bad input', () => {
  assert.throws(() => run(['2', '10', '500']));
});
