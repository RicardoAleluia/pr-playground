import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/mi2nmi.js';

test('mi2nmi', () => {
  assert.equal(run(['100']), '86.8976');
});

test('mi2nmi rejects bad input', () => {
  assert.throws(() => run(['a']));
});
