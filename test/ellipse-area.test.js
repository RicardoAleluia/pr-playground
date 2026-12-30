import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/ellipse-area.js';

test('ellipse-area', () => {
  assert.equal(run(['2', '1']), '6.2832');
});

test('ellipse-area rejects bad input', () => {
  assert.throws(() => run(['2']));
});
