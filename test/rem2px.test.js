import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/rem2px.js';

test('rem2px', () => {
  assert.equal(run(['1.5']), '24px');
});

test('rem2px rejects bad input', () => {
  assert.throws(() => run(['a']));
});
