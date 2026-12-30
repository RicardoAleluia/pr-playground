import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/ly2km.js';

test('ly2km', () => {
  assert.equal(run(['1']), '9460730500000');
});

test('ly2km rejects bad input', () => {
  assert.throws(() => run(['a']));
});
