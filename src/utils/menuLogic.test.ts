import test from 'node:test';
import assert from 'node:assert/strict';
import { GALLERY_ITEMS, MENU_ITEMS } from '../data/naskenData';
import {
  addToCart,
  BULK_ORDER_THRESHOLD,
  calculateOrderSummary,
  DRINK_DISCLAIMER,
  estimatePickupWaitTime,
  filterMenuItems,
  formatPickupClockRange,
  formatRM,
  formatScheduledPickupDate,
  getLocalDateInputValue,
  getMenuItemDisclaimer,
  getPickupTimeSlots,
  isBulkOrder,
  requiresDisclaimerBeforeAdd,
  updateCartQuantity,
  validateScheduledPickup,
} from './menuLogic';

test('filterMenuItems filters by category and search query', () => {
  const matcha = filterMenuItems(MENU_ITEMS, 'Coffee & Matcha', 'matcha');
  assert.equal(matcha.length, 4);
  assert.equal(matcha.some((i) => i.id === 'matcha-latte'), false);
  assert.ok(matcha.some((i) => i.id === 'matcha-cold'));

  const coffeeAndMatcha = filterMenuItems(MENU_ITEMS, 'Coffee & Matcha', '');
  assert.equal(coffeeAndMatcha.length, 17);
  assert.equal(coffeeAndMatcha.some((i) => i.id === 'matcha-latte'), false);
  assert.equal(coffeeAndMatcha.some((i) => i.id === 'iced-latte'), false);
  assert.equal(coffeeAndMatcha.some((i) => i.id === 'iced-americano'), false);
  assert.ok(coffeeAndMatcha.some((i) => i.id === 'biscoff-frappe'));
  assert.ok(coffeeAndMatcha.some((i) => i.id === 'espresso-soda'));

  const cake = filterMenuItems(MENU_ITEMS, 'Cake', '');
  assert.equal(cake.length, 17);
  assert.ok(cake.every((i) => i.category === 'Cake'));
  assert.ok(cake.some((i) => i.id === 'ncm-burnt-cheese-cake'));
  assert.equal(cake.some((i) => i.id === 'manis-memikat'), false);
  assert.equal(cake.some((i) => i.id === 'butter-croissant'), false);
  assert.equal(cake.some((i) => i.id === 'chocolate-indulgence'), false);
  assert.equal(cake.some((i) => i.id === 'ncm-almond-london-cookies'), false);
  assert.equal(cake.some((i) => i.id === 'ncm-almond-rocher-cookies'), false);
  assert.equal(cake.some((i) => i.id === 'ncm-arab-makmur-cookies'), false);

  assert.equal(GALLERY_ITEMS.length, 6);
  assert.ok(GALLERY_ITEMS.some((i) => i.id === 'matcha-latte'));
  assert.ok(GALLERY_ITEMS.some((i) => i.id === 'iced-latte'));

  const food = filterMenuItems(MENU_ITEMS, 'Food', '');
  assert.equal(food.length, 21);
  assert.ok(food.some((i) => i.id === 'nasi-butter-chicken'));
  assert.ok(food.some((i) => i.id === 'lamb-chop-grill'));
  assert.ok(food.some((i) => i.id === 'kaya-toast'));

  const pastry = filterMenuItems(MENU_ITEMS, 'Pastry', '');
  assert.equal(pastry.length, 5);
  assert.ok(pastry.some((i) => i.id === 'pastry-chocolate-roll'));
  assert.ok(pastry.some((i) => i.id === 'pastry-baker-croissant'));

  const bottles = filterMenuItems(MENU_ITEMS, '1L Bottle', '');
  assert.equal(bottles.length, 5);
  assert.ok(bottles.some((i) => i.id === 'bottle-1l-spanish-latte'));
  assert.ok(bottles.some((i) => i.id === 'bottle-1l-mocha'));

  const rush = filterMenuItems(MENU_ITEMS, 'All', '', true);
  assert.ok(rush.every((i) => i.isRushExpress));
});

test('cart add, quantity update, and order summary totals compute cleanly', () => {
  const latte = MENU_ITEMS.find((i) => i.id === 'classic-hot-latte')!;
  const burntCheese = MENU_ITEMS.find((i) => i.id === 'ncm-burnt-cheese-cake')!;

  let cart = addToCart([], latte);
  cart = addToCart(cart, latte);
  cart = addToCart(cart, burntCheese);

  assert.equal(cart.length, 2);
  assert.equal(cart[0].quantity, 2);

  const summary = calculateOrderSummary(cart);
  assert.equal(summary.itemCount, 3);
  assert.equal(summary.subtotal, 35);
  assert.equal(summary.sst, 2.1);
  assert.equal(summary.total, 37.1);
  assert.equal(formatRM(summary.total), 'RM 37.10');

  cart = updateCartQuantity(cart, burntCheese.id, -1);
  assert.equal(cart.length, 1);
});

test('getMenuItemDisclaimer applies to every latte, matcha, frappe, and mocha drink', () => {
  const disclaimerItems = MENU_ITEMS.filter(
    (item) => getMenuItemDisclaimer(item) !== null
  );
  assert.equal(disclaimerItems.length, 20);
  assert.ok(
    disclaimerItems.every((item) => getMenuItemDisclaimer(item) === DRINK_DISCLAIMER)
  );

  assert.equal(
    getMenuItemDisclaimer(MENU_ITEMS.find((i) => i.id === 'iced-latte-caramel')!),
    DRINK_DISCLAIMER
  );
  assert.equal(
    getMenuItemDisclaimer(MENU_ITEMS.find((i) => i.id === 'matcha-cold')!),
    DRINK_DISCLAIMER
  );
  assert.equal(
    getMenuItemDisclaimer(MENU_ITEMS.find((i) => i.id === 'biscoff-frappe')!),
    DRINK_DISCLAIMER
  );
  assert.equal(
    getMenuItemDisclaimer(MENU_ITEMS.find((i) => i.id === 'mocha-hot')!),
    DRINK_DISCLAIMER
  );
  assert.equal(
    getMenuItemDisclaimer(MENU_ITEMS.find((i) => i.id === 'bottle-1l-spanish-latte')!),
    DRINK_DISCLAIMER
  );
  assert.equal(
    getMenuItemDisclaimer(MENU_ITEMS.find((i) => i.id === 'bottle-1l-mocha')!),
    DRINK_DISCLAIMER
  );

  assert.equal(
    getMenuItemDisclaimer(MENU_ITEMS.find((i) => i.id === 'espresso-soda')!),
    null
  );
  assert.equal(
    getMenuItemDisclaimer(MENU_ITEMS.find((i) => i.id === 'bottle-1l-americano')!),
    null
  );
  assert.equal(
    getMenuItemDisclaimer(MENU_ITEMS.find((i) => i.id === 'ncm-burnt-cheese-cake')!),
    null
  );

  assert.equal(
    getMenuItemDisclaimer(GALLERY_ITEMS.find((i) => i.id === 'matcha-latte')!),
    DRINK_DISCLAIMER
  );
  assert.equal(
    getMenuItemDisclaimer(GALLERY_ITEMS.find((i) => i.id === 'iced-latte')!),
    DRINK_DISCLAIMER
  );

  assert.equal(
    requiresDisclaimerBeforeAdd(MENU_ITEMS.find((i) => i.id === 'mocha-hot')!),
    true
  );
  assert.equal(
    requiresDisclaimerBeforeAdd(MENU_ITEMS.find((i) => i.id === 'matcha-cold')!),
    true
  );
  assert.equal(
    requiresDisclaimerBeforeAdd(MENU_ITEMS.find((i) => i.id === 'ncm-burnt-cheese-cake')!),
    false
  );
});

test('estimatePickupWaitTime and formatPickupClockRange scale with cart contents', () => {
  assert.equal(estimatePickupWaitTime([]), null);

  const cake = MENU_ITEMS.find((i) => i.id === 'ncm-burnt-cheese-cake')!;
  const latte = MENU_ITEMS.find((i) => i.id === 'classic-hot-latte')!;
  const food = MENU_ITEMS.find((i) => i.id === 'nasi-butter-chicken')!;

  const cakeWait = estimatePickupWaitTime(addToCart([], cake))!;
  assert.equal(cakeWait.minMinutes, 5);
  assert.equal(cakeWait.maxMinutes, 10);
  assert.equal(cakeWait.durationLabel, '5–10 mins');
  assert.equal(cakeWait.hasKitchenFood, false);

  const drinkWait = estimatePickupWaitTime(addToCart([], latte))!;
  assert.equal(drinkWait.durationLabel, '7–12 mins');

  let comboCart = addToCart([], food);
  comboCart = addToCart(comboCart, latte);
  const comboWait = estimatePickupWaitTime(comboCart)!;
  assert.equal(comboWait.hasKitchenFood, true);
  assert.equal(comboWait.minMinutes, 14);
  assert.equal(comboWait.durationLabel, '14–19 mins');

  const baseTime = new Date('2026-12-19T08:50:00');
  assert.equal(formatPickupClockRange(comboWait, baseTime), '9.04 a.m – 9.09 a.m');
});

test('scheduling helpers generate operating slots, detect bulk orders, and validate pickup dates', () => {
  const slots = getPickupTimeSlots();
  assert.equal(slots.length, 30);
  assert.equal(slots[0], '8.00 a.m – 8.30 a.m');
  assert.equal(slots[slots.length - 1], '10.30 p.m – 11.00 p.m');

  const latte = MENU_ITEMS.find((i) => i.id === 'classic-hot-latte')!;
  const smallCart = [{ item: latte, quantity: BULK_ORDER_THRESHOLD - 1 }];
  const bulkCart = [{ item: latte, quantity: BULK_ORDER_THRESHOLD }];
  assert.equal(isBulkOrder(smallCart), false);
  assert.equal(isBulkOrder(bulkCart), true);

  const now = new Date(2026, 11, 19, 9, 0);
  assert.equal(getLocalDateInputValue(now), '2026-12-19');
  assert.ok(validateScheduledPickup('', slots[0], now));
  assert.ok(validateScheduledPickup('2026-12-18', slots[0], now));
  assert.ok(validateScheduledPickup('2026-12-19', '', now));
  assert.equal(validateScheduledPickup('2026-12-19', slots[4], now), null);
  assert.match(formatScheduledPickupDate('2026-12-19'), /19 Dec 2026/);
});

