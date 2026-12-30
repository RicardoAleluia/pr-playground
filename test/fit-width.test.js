import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/fit-width.js';

test('fit-width', () => {
  assert.equal(run(['1920', '1080', '1280']), '720');
});

test('fit-width rejects bad input', () => {
  assert.throws(() => run(['1920', '1080']));
});
