import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/url-parts.js';

test('url-parts', () => {
  assert.equal(run(['https://a.com:8080/x?q=1#top']), 'protocol: https:\nhostname: a.com\nport: 8080\npathname: /x\nsearch: ?q=1\nhash: #top');
});

test('url-parts rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
