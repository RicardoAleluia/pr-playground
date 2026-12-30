import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/halfwidth.js';

test('halfwidth', () => {
  assert.equal(run(['Ｗｉｄｅ１']), 'Wide1');
});
