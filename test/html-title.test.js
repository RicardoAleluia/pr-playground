import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/html-title.js';

test('html-title', () => {
  assert.equal(run(['<head><title> My  page </title></head>']), 'My page');
});

test('html-title rejects bad input', () => {
  assert.throws(() => run(['<p>']));
});
