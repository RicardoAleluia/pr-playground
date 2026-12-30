import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/normal-cdf.js';

test('normal-cdf', () => {
  assert.equal(run(['0']), '0.5');
  assert.equal(run(['1.96']), '0.975');
  assert.equal(run(['85', '100', '15']), '0.1587');
});

test('normal-cdf rejects bad input', () => {
  assert.throws(() => run(['a']));
});
