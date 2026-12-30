import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/shades.js';

test('shades', () => {
  assert.equal(run(['#ffffff', '4']), '#000000 #555555 #aaaaaa #ffffff');
});

test('shades rejects bad input', () => {
  assert.throws(() => run(['red']));
});
