import test from 'node:test';
import assert from 'node:assert/strict';
import { OUTLETS } from '../data/naskenData';
import { filterOutlets } from './outletLogic';

test('filterOutlets filters by state, rush lane, and query', () => {
  const terengganu = filterOutlets(OUTLETS, 'Terengganu', '');
  assert.equal(terengganu.length, 2);

  const jeli = filterOutlets(OUTLETS, 'Kelantan', 'Jeli');
  assert.equal(jeli.length, 1);
  assert.equal(jeli[0].branchNumber, 34);

  const rush = filterOutlets(OUTLETS, 'All', '', true);
  assert.ok(rush.every((o) => o.hasNaskenRush));
});
