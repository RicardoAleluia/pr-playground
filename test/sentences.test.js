import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/sentences.js';

test('sentences', () => {
  assert.equal(run(['Hi. How are you? Good!']), '3');
});
