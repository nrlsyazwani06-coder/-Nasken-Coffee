import test from 'node:test';
import assert from 'node:assert/strict';
import { FEEDBACK_CATEGORIES, FEEDBACK_MAX_LENGTH } from '../data/feedbackData';
import {
  clampFeedbackComment,
  createFeedbackRecord,
  formatFeedbackCounter,
  getFeedbackCategory,
  isValidStarRating,
} from './feedbackLogic';

test('feedback categories contain the 6 expected options in order', () => {
  assert.deepEqual(
    FEEDBACK_CATEGORIES.map((c) => c.label),
    ['Product', 'Delivery', 'Service', 'Nasken App', 'Outlet', 'Others']
  );
  assert.equal(getFeedbackCategory('product')?.ratingPrompt, 'How was your product experience?');
  assert.equal(getFeedbackCategory('delivery')?.commentPlaceholder, 'Encountered any issue with our riders?');
  assert.equal(getFeedbackCategory(null), null);
});

test('clampFeedbackComment and formatFeedbackCounter enforce the 200-character limit', () => {
  const longText = 'a'.repeat(250);
  const clamped = clampFeedbackComment(longText);
  assert.equal(clamped.length, FEEDBACK_MAX_LENGTH);
  assert.equal(formatFeedbackCounter(''), '0/200');
  assert.equal(formatFeedbackCounter('Great latte!'), '12/200');
  assert.equal(formatFeedbackCounter(longText), '200/200');
});

test('isValidStarRating accepts integers 1..5 only', () => {
  assert.equal(isValidStarRating(0), false);
  assert.equal(isValidStarRating(6), false);
  assert.equal(isValidStarRating(3.5), false);
  assert.equal(isValidStarRating(1), true);
  assert.equal(isValidStarRating(5), true);
});

test('createFeedbackRecord builds a valid feedback record and rejects invalid ratings', () => {
  assert.equal(createFeedbackRecord('product', 0, 'Test'), null);
  const record = createFeedbackRecord('product', 4, '  Loved the iced latte!  ', 4242);
  assert.deepEqual(record, {
    reference: 'NK-FB-5242',
    categoryId: 'product',
    categoryLabel: 'Product',
    rating: 4,
    comment: 'Loved the iced latte!',
  });
});
