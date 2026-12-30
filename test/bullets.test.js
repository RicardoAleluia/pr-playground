import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/bullets.js';

test('bullets', () => {
  assert.equal(run(['milk', 'brown bread']), '- milk\n- brown bread');
});

test('bullets rejects bad input', () => {
  assert.throws(() => run([]));
});
