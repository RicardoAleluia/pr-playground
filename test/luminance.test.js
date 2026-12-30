import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/luminance.js';

test('luminance', () => {
  assert.equal(run(['#ffffff']), '1');
  assert.equal(run(['#ff0000']), '0.2126');
});

test('luminance rejects bad input', () => {
  assert.throws(() => run(['red']));
});
