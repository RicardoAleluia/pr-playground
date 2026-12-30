import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/powers.js';

test('powers', () => {
  assert.equal(run(['2', '6']), '1 2 4 8 16 32');
});

test('powers rejects bad input', () => {
  assert.throws(() => run(['2']));
  assert.throws(() => run(['2', '0']));
});
