import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/cron-explain.js';

test('cron-explain', () => {
  assert.equal(run(['30', '8', '*', '*', '1-5']), 'minute: 30\nhour: 8\nday of the month: every\nmonth: every\nday of the week: 1 to 5');
  assert.equal(run(['*/15 * * * *']), 'minute: every 15\nhour: every\nday of the month: every\nmonth: every\nday of the week: every');
});

test('cron-explain rejects bad input', () => {
  assert.throws(() => run(['61', '*', '*', '*', '*']));
  assert.throws(() => run(['5']));
});
