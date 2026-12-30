import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/century.js';

test('century', () => {
  assert.equal(run(['2000']), '20');
  assert.equal(run(['2001']), '21');
});

test('century rejects bad input', () => {
  assert.throws(() => run(['0']));
});
