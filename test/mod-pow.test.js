import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/mod-pow.js';

test('mod-pow', () => {
  assert.equal(run(['4', '13', '497']), '445');
});

test('mod-pow rejects bad input', () => {
  assert.throws(() => run(['2', '3', '0']));
  assert.throws(() => run(['2', '3']));
});
