import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/crop-ratio.js';

test('crop-ratio', () => {
  assert.equal(run(['1920', '1080', '1:1']), '1080 x 1080');
  assert.equal(run(['1000', '1000', '16:9']), '1000 x 563');
});

test('crop-ratio rejects bad input', () => {
  assert.throws(() => run(['1920', '1080']));
});
