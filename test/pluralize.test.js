import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/pluralize.js';

test('pluralize', () => {
  assert.equal(run(['city']), 'cities');
  assert.equal(run(['box']), 'boxes');
  assert.equal(run(['child']), 'children');
  assert.equal(run(['day']), 'days');
});

test('pluralize rejects bad input', () => {
  assert.throws(() => run([]));
});
