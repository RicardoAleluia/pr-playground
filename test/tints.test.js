import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/tints.js';

test('tints', () => {
  assert.equal(run(['#000000', '4']), '#000000 #555555 #aaaaaa #ffffff');
});

test('tints rejects bad input', () => {
  assert.throws(() => run(['red']));
});
