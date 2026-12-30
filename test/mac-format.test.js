import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/mac-format.js';

test('mac-format', () => {
  assert.equal(run(['00-1A-2B-3C-4D-5E']), '00:1a:2b:3c:4d:5e');
});

test('mac-format rejects bad input', () => {
  assert.throws(() => run(['00-1A']));
});
