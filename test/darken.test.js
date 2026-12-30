import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/darken.js';

test('darken', () => {
  assert.equal(run(['#ffffff', '20']), '#cccccc');
});

test('darken rejects bad input', () => {
  assert.throws(() => run(['#ffffff']));
});
