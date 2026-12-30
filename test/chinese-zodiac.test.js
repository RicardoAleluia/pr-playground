import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/chinese-zodiac.js';

test('chinese-zodiac', () => {
  assert.equal(run(['2024']), 'Dragon');
  assert.equal(run(['2000']), 'Dragon');
  assert.equal(run(['2026']), 'Horse');
});

test('chinese-zodiac rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
