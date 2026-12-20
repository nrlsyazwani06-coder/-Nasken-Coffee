import test from 'node:test';
import assert from 'node:assert/strict';
import { NEWS_ARTICLES } from '../data/naskenData';
import { filterNewsArticles, formatArticleCountLabel } from './newsLogic';

test('filterNewsArticles filters by category and search text', () => {
  const branches = filterNewsArticles(NEWS_ARTICLES, '', 'Cawangan');
  assert.equal(branches.length, 2);

  const airport = filterNewsArticles(NEWS_ARTICLES, 'Airport', 'All categories');
  assert.equal(airport.length, 1);

  const kelantan = filterNewsArticles(NEWS_ARTICLES, 'Kelantan', 'All categories');
  assert.ok(kelantan.length >= 2);

  const setiu = filterNewsArticles(NEWS_ARTICLES, 'Setiu', 'Cawangan');
  assert.equal(setiu.length, 1);
  assert.equal(setiu[0].id, 'setiu-opening-2024');
});

test('formatArticleCountLabel handles empty and non-empty lists', () => {
  assert.equal(formatArticleCountLabel(0, 6), '0 of 6 articles');
  assert.equal(formatArticleCountLabel(6, 6), '1–6 of 6 articles');
});
