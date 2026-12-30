import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/pint2l.js';

test('pint2l', () => {
  assert.equal(run(['2']), '1.1365');
});

test('pint2l rejects bad input', () => {
  assert.throws(() => run(['a']));
});
