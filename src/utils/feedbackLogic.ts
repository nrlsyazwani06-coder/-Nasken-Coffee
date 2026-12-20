import {
  FEEDBACK_CATEGORIES,
  FEEDBACK_MAX_LENGTH,
  FeedbackCategory,
  FeedbackCategoryId,
} from '../data/feedbackData';

export type FeedbackStep = 'categories' | 'rating' | 'comment' | 'submitted';

export interface FeedbackRecord {
  reference: string;
  categoryId: FeedbackCategoryId;
  categoryLabel: string;
  rating: number;
  comment: string;
}

export function getFeedbackCategory(
  categoryId: FeedbackCategoryId | null
): FeedbackCategory | null {
  if (!categoryId) return null;
  return FEEDBACK_CATEGORIES.find((item) => item.id === categoryId) ?? null;
}

export function clampFeedbackComment(text: string): string {
  return text.slice(0, FEEDBACK_MAX_LENGTH);
}

export function formatFeedbackCounter(text: string): string {
  return `${Math.min(text.length, FEEDBACK_MAX_LENGTH)}/${FEEDBACK_MAX_LENGTH}`;
}

export function isValidStarRating(rating: number): boolean {
  return Number.isInteger(rating) && rating >= 1 && rating <= 5;
}

export function formatFeedbackReference(seed = Date.now()): string {
  const digits = String((Math.abs(Math.floor(seed)) % 9000) + 1000);
  return `NK-FB-${digits}`;
}

export function createFeedbackRecord(
  categoryId: FeedbackCategoryId,
  rating: number,
  comment: string,
  seed = Date.now()
): FeedbackRecord | null {
  const category = getFeedbackCategory(categoryId);
  if (!category || !isValidStarRating(rating)) {
    return null;
  }
  return {
    reference: formatFeedbackReference(seed),
    categoryId: category.id,
    categoryLabel: category.label,
    rating,
    comment: clampFeedbackComment(comment.trim()),
  };
}
