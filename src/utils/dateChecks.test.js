import test from 'node:test';
import assert from 'node:assert/strict';
import { parseDate } from './calc.js';
import { checkApplication, checkPermit, todayDate } from './dateChecks.js';
import { WINDOWS, INTAKE } from '../data/applicationWindows.js';
import { UNIVERSITIES } from '../data/universities.js';
import { SOURCES } from '../data/whyAustria.js';

const apply = (planned, today = '2026-12-24') => checkApplication({
  planned: parseDate(planned), today: parseDate(today),
  opens: parseDate('2027-02-06'), closes: parseDate('2027-03-31'), intakeStart: parseDate('2027-10-01'),
});

test('nobody is told they can apply before the window opens', () => {
  assert.equal(apply('2027-02-05').status, 'early');
  assert.equal(apply('2027-02-06').status, 'good');
});

test('the last two weeks are tight, because certified documents take time', () => {
  assert.deepEqual(apply('2027-03-16'), { status: 'good', daysLeft: 15 });
  assert.deepEqual(apply('2027-03-17'), { status: 'tight', daysLeft: 14 });
});

test('the closing day still counts, the day after does not', () => {
  assert.deepEqual(apply('2027-03-31'), { status: 'tight', daysLeft: 0 });
  assert.equal(apply('2027-04-01').status, 'late');
});

test('a date that has passed is an error, even if the window was open then', () => {
  assert.equal(apply('2027-03-01', '2027-03-02').status, 'past');
  assert.equal(apply('2027-03-02', '2027-03-02').status, 'good');
});

test('we give no answer once the intake we have dates for has started', () => {
  assert.equal(apply('2027-09-30').status, 'late');
  assert.equal(apply('2027-10-01').status, 'outside');
});

test('no date gives no result', () => assert.equal(apply(''), null));

test('today is the visitor’s calendar day, not the UTC day', () => {
  assert.equal(todayDate(new Date(2027, 1, 6, 0, 5)), parseDate('2027-02-06'));
  assert.equal(todayDate(new Date(2027, 1, 6, 23, 55)), parseDate('2027-02-06'));
});

const permit = (...dates) => checkPermit(...dates.map(parseDate));

test('permit: the file cannot reach the authority before it was filed', () => {
  assert.equal(permit('2027-06-02', '2027-06-01', '2027-09-05').status, 'order');
  assert.notEqual(permit('2027-06-01', '2027-06-01', '2027-09-05').status, 'order');
});

test('permit: results change at the 12-week and 4-week marks', () => {
  assert.equal(permit('2027-05-01', '2027-06-01', '2027-08-24').status, 'good');
  assert.equal(permit('2027-05-01', '2027-06-01', '2027-08-23').status, 'tight');
  assert.equal(permit('2027-05-01', '2027-06-01', '2027-06-29').status, 'tight');
  assert.equal(permit('2027-05-01', '2027-06-01', '2027-06-28').status, 'late');
  assert.equal(permit('2027-05-01', '', '2027-06-28'), null);
});

test('every university has options with a source, and every window is in order', () => {
  for (const { id } of UNIVERSITIES) {
    assert.ok(WINDOWS[id]?.length, id);
    for (const o of WINDOWS[id]) {
      assert.ok(SOURCES[o.source], `${id}: ${o.source}`);
      if (!o.opens) continue;
      assert.ok(parseDate(o.opens) < parseDate(o.closes), `${id}: ${o.label}`);
      assert.ok(parseDate(o.closes) < parseDate(INTAKE.starts), `${id}: ${o.label}`);
    }
  }
});
