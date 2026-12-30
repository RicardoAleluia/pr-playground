import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/oz2g.js';

test('oz2g', () => {
  assert.equal(run(['1']), '28.3495');
});

test('oz2g rejects bad input', () => {
  assert.throws(() => run(['a']));
});
