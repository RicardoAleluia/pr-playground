import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/dms.js';

test('dms', () => {
  assert.equal(run(['38.7223']), '38°43\'20"');
  assert.equal(run(['-9.5']), '-9°30\'0"');
});

test('dms rejects bad input', () => {
  assert.throws(() => run(['a']));
});
