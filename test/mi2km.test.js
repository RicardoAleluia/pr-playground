import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/mi2km.js';

test('mi2km', () => {
  assert.equal(run(['26.2']), '42.16');
});

test('mi2km rejects bad input', () => {
  assert.throws(() => run(['x']));
});
