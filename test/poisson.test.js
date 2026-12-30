import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/poisson.js';

test('poisson', () => {
  assert.equal(run(['2', '0']), '0.135335');
  assert.equal(run(['2', '2']), '0.270671');
});

test('poisson rejects bad input', () => {
  assert.throws(() => run(['2', '-1']));
});
