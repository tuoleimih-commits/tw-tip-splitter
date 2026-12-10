const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const context = {};
vm.createContext(context);
vm.runInContext(fs.readFileSync('logic.js', 'utf8'), context);
const calculateSplit = context.TipSplitter.calculateSplit;
const formatTWD = context.TipSplitter.formatTWD;

test('calculates tip and splits remainder so shares add up exactly', () => {
  const result = calculateSplit(1000, 10, 3);
  assert.deepEqual(JSON.parse(JSON.stringify(result)), {
    amount: 1000, tip: 100, total: 1100, people: 3, each: 366, extraPeople: 2, higherShare: 367
  });
  assert.equal(result.each * 3 + result.extraPeople, result.total);
});

test('supports zero tip and one person', () => {
  assert.equal(calculateSplit(500, 0, 1).each, 500);
});

test('formats amounts with an unambiguous NT$ prefix', () => {
  assert.equal(formatTWD(1100), 'NT$1,100');
  assert.equal(formatTWD(0), 'NT$0');
  assert.equal(formatTWD(366.4), 'NT$366');
  assert.equal(formatTWD(-500), '-NT$500');
  assert.throws(() => formatTWD(Number.NaN), /金額/);
});

test('rejects invalid amount, tip, and people count', () => {
  assert.throws(() => calculateSplit(-1, 10, 2), /金額/);
  assert.throws(() => calculateSplit(100, 101, 2), /小費比例/);
  assert.throws(() => calculateSplit(100, 10, 0), /分攤人數/);
});
