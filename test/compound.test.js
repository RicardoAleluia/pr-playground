import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/compound.js';

test('compound', () => {
  assert.equal(run(['1000', '10', '2']), '1210.00');
  assert.equal(run(['1000', '12', '1', '12']), '1126.83');
});

test('compound rejects bad input', () => {
  assert.throws(() => run(['1000', '10']));
});
