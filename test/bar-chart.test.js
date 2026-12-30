import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/bar-chart.js';

test('bar-chart', () => {
  assert.equal(run(['3', '10']), ' 3 | ###\n10 | ##########');
  assert.equal(run(['80', '20']), '80 | ########################################\n20 | ##########');
});

test('bar-chart rejects bad input', () => {
  assert.throws(() => run(['1', '-2']));
});
