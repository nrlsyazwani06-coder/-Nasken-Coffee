import assert from 'node:assert/strict';
import test from 'node:test';
import { NCM_BAKERY_PRODUCTS } from '../data/ncmBakeryData.ts';
import {
  filterBakeryProducts,
  groupBakeryProductsByCategory,
  toBakeryCartItem,
} from './bakeryLogic.ts';

test('filterBakeryProducts filters by category and search text', () => {
  const milleCrepes = filterBakeryProducts(NCM_BAKERY_PRODUCTS, 'Mille Crepe Cakes', '');
  assert.equal(milleCrepes.length, 3);

  const biscoffMatches = filterBakeryProducts(NCM_BAKERY_PRODUCTS, 'All', 'Biscoff');
  assert.ok(biscoffMatches.length >= 5);
  assert.ok(biscoffMatches.every((p) => `${p.name} ${p.description ?? ''} ${p.ingredients ?? ''} ${p.taste ?? ''}`.toLowerCase().includes('biscoff')));

  const cookies = filterBakeryProducts(NCM_BAKERY_PRODUCTS, 'Cookies', 'Makmur');
  assert.equal(cookies.length, 1);
  assert.equal(cookies[0].id, 'arab-makmur-cookies');
});

test('groupBakeryProductsByCategory groups into the 6 bakery sections in order', () => {
  const grouped = groupBakeryProductsByCategory(NCM_BAKERY_PRODUCTS);
  assert.equal(grouped.length, 6);
  assert.deepEqual(
    grouped.map((g) => g.category),
    [
      'Burnt Cheesecakes',
      'Chilled Cheesecakes',
      'Premium Cakes',
      'Mille Crepe Cakes',
      'Seasonal Cakes',
      'Cookies',
    ]
  );
});

test('toBakeryCartItem creates distinct Slice, Whole, and Tub MenuItem entries', () => {
  const crepe = NCM_BAKERY_PRODUCTS.find((p) => p.id === 'biscoff-mille-crepe-cake')!;
  const sliceItem = toBakeryCartItem(crepe, 'Slice');
  const wholeItem = toBakeryCartItem(crepe, 'Whole');
  assert.equal(sliceItem?.price, 15);
  assert.equal(wholeItem?.price, 150);
  assert.notEqual(sliceItem?.id, wholeItem?.id);

  const cookie = NCM_BAKERY_PRODUCTS.find((p) => p.id === 'arab-makmur-cookies')!;
  const tubItem = toBakeryCartItem(cookie, 'Tub');
  assert.equal(tubItem?.price, 25);
  assert.equal(toBakeryCartItem(cookie, 'Slice'), null);
});
