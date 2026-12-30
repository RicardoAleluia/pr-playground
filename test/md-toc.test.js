import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/md-toc.js';

test('md-toc', () => {
  assert.equal(run(['# My App\ntext\n## How to use']), '- [My App](#my-app)\n  - [How to use](#how-to-use)');
  assert.equal(run(['text']), 'none');
});
