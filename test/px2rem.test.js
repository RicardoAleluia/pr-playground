import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/px2rem.js';

test('px2rem', () => {
  assert.equal(run(['24']), '1.5rem');
  assert.equal(run(['20', '10']), '2rem');
});

test('px2rem rejects bad input', () => {
  assert.throws(() => run(['a']));
});
