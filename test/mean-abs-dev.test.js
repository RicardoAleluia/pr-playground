import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/mean-abs-dev.js';

test('mean-abs-dev', () => {
  assert.equal(run(['2', '2', '3', '4', '14']), '3.6');
});

test('mean-abs-dev rejects bad input', () => {
  assert.throws(() => run(['a']));
});
