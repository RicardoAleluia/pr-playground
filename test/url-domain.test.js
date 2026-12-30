import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/url-domain.js';

test('url-domain', () => {
  assert.equal(run(['https://www.example.com/a']), 'example.com');
});

test('url-domain rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
