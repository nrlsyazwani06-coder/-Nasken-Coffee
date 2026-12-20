export type FeedbackCategoryId =
  | 'product'
  | 'delivery'
  | 'service'
  | 'app'
  | 'outlet'
  | 'others';

export interface FeedbackCategory {
  id: FeedbackCategoryId;
  label: string;
  ratingPrompt: string;
  commentPlaceholder: string;
}

export const FEEDBACK_MAX_LENGTH = 200;

export const FEEDBACK_CATEGORIES: FeedbackCategory[] = [
  {
    id: 'product',
    label: 'Product',
    ratingPrompt: 'How was your product experience?',
    commentPlaceholder: 'Any thoughts on our drinks, food, or bakery?',
  },
  {
    id: 'delivery',
    label: 'Delivery',
    ratingPrompt: 'How was your delivery experience?',
    commentPlaceholder: 'Encountered any issue with our riders?',
  },
  {
    id: 'service',
    label: 'Service',
    ratingPrompt: 'How was your service experience?',
    commentPlaceholder: 'How did our team serve you today?',
  },
  {
    id: 'app',
    label: 'Nasken App',
    ratingPrompt: 'How was your Nasken App experience?',
    commentPlaceholder: 'Encountered any issue with the Nasken App?',
  },
  {
    id: 'outlet',
    label: 'Outlet',
    ratingPrompt: 'How was your outlet experience?',
    commentPlaceholder: 'Any feedback on our outlet ambience or comfort?',
  },
  {
    id: 'others',
    label: 'Others',
    ratingPrompt: 'How was your overall experience?',
    commentPlaceholder: 'Tell us how we can make your experience better...',
  },
];
