import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/bytes.js';

test('bytes', () => {
  assert.equal(run(['1536']), '1.5 KiB');
  assert.equal(run(['10']), '10 B');
});

test('bytes rejects bad input', () => {
  assert.throws(() => run(['-1']));
});
