import test from 'node:test';
import assert from 'node:assert/strict';
import { RUSH_COMBOS } from '../data/rushCombos';
import { DRINK_DISCLAIMER, getMenuItemDisclaimer } from './menuLogic';
import { getRushComboSavings, toRushComboCartItem } from './rushComboLogic';

test('all Nasken Rush combos discount their regular price cleanly', () => {
  assert.equal(RUSH_COMBOS.length, 4);
  for (const combo of RUSH_COMBOS) {
    assert.ok(combo.items.length >= 2);
    assert.ok(getRushComboSavings(combo) > 0);
  }
  assert.equal(getRushComboSavings(RUSH_COMBOS[0]), 3);
  assert.equal(getRushComboSavings(RUSH_COMBOS[3]), 5.5);
});

test('toRushComboCartItem preserves disclaimer rules for latte/matcha combos and exempts Americano share combo', () => {
  const morningItem = toRushComboCartItem(RUSH_COMBOS[0]);
  assert.equal(morningItem.price, 19.9);
  assert.equal(getMenuItemDisclaimer(morningItem), DRINK_DISCLAIMER);

  const matchaItem = toRushComboCartItem(RUSH_COMBOS[2]);
  assert.equal(getMenuItemDisclaimer(matchaItem), DRINK_DISCLAIMER);

  const americanoShareItem = toRushComboCartItem(RUSH_COMBOS[3]);
  assert.equal(americanoShareItem.price, 39.9);
  assert.equal(getMenuItemDisclaimer(americanoShareItem), null);
});
