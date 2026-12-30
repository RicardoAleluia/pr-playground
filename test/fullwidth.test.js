import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/fullwidth.js';

test('fullwidth', () => {
  assert.equal(run(['Wide1']), 'Ｗｉｄｅ１');
});
