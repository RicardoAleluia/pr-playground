import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/scientific.js';

test('scientific', () => {
  assert.equal(run(['123000']), '1.23e+5');
});

test('scientific rejects bad input', () => {
  assert.throws(() => run(['a']));
});
