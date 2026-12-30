import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/md-link.js';

test('md-link', () => {
  assert.equal(run(['https://a.com', 'My', 'site']), '[My site](https://a.com)');
});

test('md-link rejects bad input', () => {
  assert.throws(() => run(['https://a.com']));
});
