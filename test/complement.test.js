import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/complement.js';

test('complement', () => {
  assert.equal(run(['#ff0000']), '#00ffff');
  assert.equal(run(['#336699']), '#996633');
});

test('complement rejects bad input', () => {
  assert.throws(() => run(['red']));
});
