import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/kg2st.js';

test('kg2st', () => {
  assert.equal(run(['63.5029318']), '10');
});

test('kg2st rejects bad input', () => {
  assert.throws(() => run(['a']));
});
