import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/leap.js';

test('leap', () => {
  assert.equal(run(['2024']), 'yes');
  assert.equal(run(['1900']), 'no');
  assert.equal(run(['2000']), 'yes');
});

test('leap rejects bad input', () => {
  assert.throws(() => run(['x']));
});
