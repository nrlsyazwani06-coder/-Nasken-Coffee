import React, { useState } from 'react';
import { CheckCircle2, ChevronLeft, Star } from 'lucide-react';
import {
  FEEDBACK_CATEGORIES,
  FEEDBACK_MAX_LENGTH,
  FeedbackCategoryId,
} from '../data/feedbackData';
import {
  FeedbackRecord,
  FeedbackStep,
  clampFeedbackComment,
  createFeedbackRecord,
  formatFeedbackCounter,
  getFeedbackCategory,
} from '../utils/feedbackLogic';
import { NaskenLogoMark } from './NaskenVisuals';

interface FeedbackWidgetProps {
  onBack?: () => void;
}

function CategoryTileIcon({ id }: { id: FeedbackCategoryId }) {
  switch (id) {
    case 'product':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12 text-[#17231C]" aria-hidden="true">
          <rect x="20" y="10" width="24" height="5" rx="2.5" fill="currentColor" />
          <rect x="16" y="15" width="32" height="6" rx="2" fill="currentColor" />
          <path d="M19 23 H45 L42 52 C41.7 54.3 39.8 56 37.5 56 H26.5 C24.2 56 22.3 54.3 22 52 Z" fill="currentColor" />
          <circle cx="32" cy="39" r="8" fill="#FFFFFF" />
          <ellipse cx="32" cy="39" rx="4.2" ry="5.5" transform="rotate(20 32 39)" fill="currentColor" />
          <path d="M30.5 34.5 C32.5 37.5 31.5 40.5 33.5 43.5" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'delivery':
      return (
        <svg viewBox="0 0 72 64" className="w-14 h-12 text-[#17231C]" aria-hidden="true">
          <line x1="6" y1="26" x2="18" y2="26" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="4" y1="32" x2="16" y2="32" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="8" y1="38" x2="18" y2="38" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="20" y="25" width="13" height="12" rx="1.5" fill="currentColor" />
          <circle cx="43" cy="18" r="5" fill="currentColor" />
          <path d="M38 24 L44 24 L47 32 L54 34 L52 38 L42 36 L44 46 L38 46 L37 36 L34 33 Z" fill="currentColor" />
          <path d="M22 42 H54 C58 42 60 39 59 35 L57 28" stroke="currentColor" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <circle cx="27" cy="48" r="7" stroke="currentColor" strokeWidth="3.5" fill="#FFFFFF" />
          <circle cx="57" cy="48" r="7" stroke="currentColor" strokeWidth="3.5" fill="#FFFFFF" />
        </svg>
      );
    case 'service':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12 text-[#17231C]" aria-hidden="true">
          <circle cx="24" cy="16" r="7" fill="currentColor" />
          <path d="M12 27 H31 C33 27 34 28 34 30 L33 41 H44 V46 H31 L27 52 H12 Z" fill="currentColor" />
          <path d="M20 27 L24 38 L28 27 Z" fill="#FFFFFF" />
          <circle cx="47" cy="24" r="2.2" fill="currentColor" />
          <path d="M36 37 C36 30.5 40.8 26 47 26 C53.2 26 58 30.5 58 37 Z" fill="currentColor" />
          <rect x="34" y="37" width="26" height="3" rx="1.5" fill="currentColor" />
        </svg>
      );
    case 'app':
      return (
        <div className="flex items-center gap-1.5">
          <svg viewBox="0 0 36 36" className="w-7 h-7 text-[#17231C]" aria-hidden="true">
            <path d="M18 3 L19.8 7.5 L24.5 7.5 L20.8 10.3 L22 14.8 L18 12.2 L14 14.8 L15.2 10.3 L11.5 7.5 L16.2 7.5 Z" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <path d="M7 11 L8 13.8 L11 13.8 L8.5 15.6 L9.4 18.5 L7 16.8 L4.6 18.5 L5.5 15.6 L3 13.8 L6 13.8 Z" fill="none" stroke="currentColor" strokeWidth="1.4" />
            <path d="M29 11 L30 13.8 L33 13.8 L30.5 15.6 L31.4 18.5 L29 16.8 L26.6 18.5 L27.5 15.6 L25 13.8 L28 13.8 Z" fill="none" stroke="currentColor" strokeWidth="1.4" />
            <path d="M14 31 V22 L17.5 17 C18.6 15.6 20.6 16.4 20.4 18.2 L20 21 H24.2 C25.6 21 26.5 22.3 26.1 23.6 L24.6 29.2 C24.3 30.3 23.3 31 22.2 31 Z" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
            <rect x="10" y="21" width="4" height="10" rx="1" fill="none" stroke="currentColor" strokeWidth="1.9" />
          </svg>
          <div className="w-8 h-12 rounded-md border-[2.5px] border-[#17231C] bg-white flex flex-col items-center justify-between py-1">
            <span className="w-3 h-0.5 rounded-full bg-[#17231C]" />
            <NaskenLogoMark size={22} className="w-5 h-5" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#17231C]" />
          </div>
        </div>
      );
    case 'outlet':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12 text-[#17231C]" aria-hidden="true">
          <path d="M12 16 H52 L57 28 H7 Z" fill="currentColor" />
          <path d="M7 28 H57 C57 32.5 53 35.5 49 35.5 C45 35.5 43 32.8 41 32.8 C39 32.8 37 35.5 32 35.5 C27 35.5 25 32.8 23 32.8 C21 32.8 19 35.5 15 35.5 C11 35.5 7 32.5 7 28 Z" fill="currentColor" />
          <path d="M13 36 H51 V54 H38 V43 H26 V54 H13 Z" fill="currentColor" />
        </svg>
      );
    case 'others':
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12 text-[#17231C]" aria-hidden="true">
          <rect x="11" y="11" width="17" height="17" rx="3.5" fill="none" stroke="currentColor" strokeWidth="3.5" />
          <rect x="36" y="11" width="17" height="17" rx="3.5" fill="none" stroke="currentColor" strokeWidth="3.5" />
          <rect x="11" y="36" width="17" height="17" rx="3.5" fill="none" stroke="currentColor" strokeWidth="3.5" />
          <rect x="36" y="36" width="17" height="17" rx="3.5" fill="none" stroke="currentColor" strokeWidth="3.5" />
        </svg>
      );
  }
}

function CategoryBadgeIllustration({ id }: { id: FeedbackCategoryId }) {
  switch (id) {
    case 'delivery':
      return (
        <div className="w-28 h-28 rounded-full bg-[#EEF2FA] flex items-center justify-center">
          <svg viewBox="0 0 120 120" className="w-24 h-24" role="img" aria-label="Delivery scooter rider illustration">
            {/* Delivery box */}
            <rect x="24" y="42" width="22" height="24" rx="2.5" fill="#1E3073" />
            <path d="M24 52 H46 M35 42 V66" stroke="#89A0E8" strokeWidth="2.2" />
            {/* Rider */}
            <circle cx="64" cy="24" r="7.5" fill="#F2C2A8" />
            <path d="M56 23 C56 17 69 16 71 21 L76 22 L57 24 Z" fill="#23378C" />
            <path d="M56 33 L70 33 L74 52 L60 54 Z" fill="#324CC4" />
            <path d="M68 36 L82 31 L84 36 L69 44 Z" fill="#324CC4" />
            <path d="M60 52 L72 52 L68 76 L61 76 Z" fill="#23378C" />
            <ellipse cx="64" cy="78" rx="6" ry="2.8" fill="#18224A" />
            {/* Scooter body */}
            <path d="M28 66 L52 66 L56 76 L72 76 L78 52 L84 52 L90 78 L80 82 H34 Z" fill="#243BA8" />
            <path d="M72 48 L88 46" stroke="#1E3073" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="38" cy="82" r="11" fill="#1B2A6B" />
            <circle cx="38" cy="82" r="5.5" fill="#FFFFFF" />
            <circle cx="88" cy="82" r="11" fill="#1B2A6B" />
            <circle cx="88" cy="82" r="5.5" fill="#FFFFFF" />
          </svg>
        </div>
      );
    case 'product':
      return (
        <div className="w-28 h-28 rounded-full bg-[#EDF3EE] flex items-center justify-center">
          <svg viewBox="0 0 120 120" className="w-24 h-24" role="img" aria-label="Nasken Coffee cup illustration">
            <ellipse cx="60" cy="96" rx="28" ry="6" fill="#C9D8CC" />
            <rect x="38" y="24" width="44" height="8" rx="4" fill="#163828" />
            <rect x="34" y="30" width="52" height="9" rx="3" fill="#214E39" />
            <path d="M39 39 H81 L75 90 C74.4 94 71.2 96 67 96 H53 C48.8 96 45.6 94 45 90 Z" fill="#FAF6EE" stroke="#163828" strokeWidth="3" />
            <rect x="42" y="54" width="36" height="24" fill="#E5A728" opacity="0.92" />
            <circle cx="60" cy="66" r="8" fill="#163828" />
            <ellipse cx="60" cy="66" rx="3.8" ry="5" transform="rotate(20 60 66)" fill="#F7F5F0" />
          </svg>
        </div>
      );
    case 'service':
      return (
        <div className="w-28 h-28 rounded-full bg-[#F5EFE2] flex items-center justify-center">
          <svg viewBox="0 0 120 120" className="w-24 h-24" role="img" aria-label="Hospitality service illustration">
            <ellipse cx="60" cy="92" rx="34" ry="7" fill="#E2D6BE" />
            <circle cx="60" cy="36" r="5" fill="#E5A728" />
            <path d="M26 74 C26 53 41 40 60 40 C79 40 94 53 94 74 Z" fill="#163828" />
            <rect x="20" y="74" width="80" height="8" rx="4" fill="#E5A728" />
            <path d="M40 62 C44 52 52 48 60 48" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.35" />
          </svg>
        </div>
      );
    case 'app':
      return (
        <div className="w-28 h-28 rounded-full bg-[#EDF3EE] flex items-center justify-center">
          <div className="w-16 h-24 rounded-2xl border-[3px] border-[#163828] bg-white shadow-sm flex flex-col items-center justify-between py-2">
            <span className="w-6 h-1 rounded-full bg-[#163828]/40" />
            <NaskenLogoMark size={36} />
            <span className="w-2 h-2 rounded-full bg-[#E5A728]" />
          </div>
        </div>
      );
    case 'outlet':
      return (
        <div className="w-28 h-28 rounded-full bg-[#F5EFE2] flex items-center justify-center">
          <svg viewBox="0 0 120 120" className="w-24 h-24" role="img" aria-label="Coffee outlet storefront illustration">
            <ellipse cx="60" cy="95" rx="36" ry="6" fill="#E2D6BE" />
            <rect x="28" y="54" width="64" height="40" rx="3" fill="#FFFFFF" stroke="#163828" strokeWidth="3" />
            <rect x="50" y="68" width="20" height="26" rx="2" fill="#E5A728" />
            <path d="M22 34 H98 L104 52 H16 Z" fill="#163828" />
            <path d="M16 52 H104 C104 58 97 62 91 62 C85 62 81 58 76 58 C71 58 67 62 60 62 C53 62 49 58 44 58 C39 58 35 62 29 62 C23 62 16 58 16 52 Z" fill="#214E39" />
          </svg>
        </div>
      );
    case 'others':
      return (
        <div className="w-28 h-28 rounded-full bg-[#EEF2FA] flex items-center justify-center">
          <svg viewBox="0 0 120 120" className="w-20 h-20 text-[#163828]" role="img" aria-label="General feedback illustration">
            <rect x="20" y="20" width="32" height="32" rx="8" fill="#163828" />
            <rect x="68" y="20" width="32" height="32" rx="8" fill="#E5A728" />
            <rect x="20" y="68" width="32" height="32" rx="8" fill="#E5A728" opacity="0.7" />
            <rect x="68" y="68" width="32" height="32" rx="8" fill="#163828" opacity="0.85" />
          </svg>
        </div>
      );
  }
}

export function FeedbackWidget({ onBack }: FeedbackWidgetProps) {
  const [step, setStep] = useState<FeedbackStep>('categories');
  const [selectedCategoryId, setSelectedCategoryId] = useState<FeedbackCategoryId | null>(null);
  const [rating, setRating] = useState<number>(0);
  const [hoveredRating, setHoveredRating] = useState<number>(0);
  const [comment, setComment] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<FeedbackRecord | null>(null);

  const activeCategory = getFeedbackCategory(selectedCategoryId);
  const displayedRating = hoveredRating || rating;

  const handleSelectCategory = (id: FeedbackCategoryId) => {
    setSelectedCategoryId(id);
    setRating(0);
    setHoveredRating(0);
    setComment('');
    setSubmittedRecord(null);
    setStep('rating');
  };

  const handleSelectStar = (starValue: number) => {
    setRating(starValue);
    setHoveredRating(0);
    setStep('comment');
  };

  const handleResetToCategories = () => {
    setStep('categories');
    setSelectedCategoryId(null);
    setRating(0);
    setHoveredRating(0);
    setComment('');
    setSubmittedRecord(null);
  };

  const handleStepBack = () => {
    if (step === 'comment') {
      setStep('rating');
      return;
    }
    handleResetToCategories();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCategoryId) return;
    const record = createFeedbackRecord(selectedCategoryId, rating, comment);
    if (!record) return;
    setSubmittedRecord(record);
    setStep('submitted');
  };

  return (
    <div
      id="contact-feedback"
      className="bg-white border border-[#DFD9CD] rounded-3xl p-6 sm:p-10 shadow-sm max-w-2xl mx-auto scroll-mt-24"
    >
      {step === 'categories' && (
        <div className="space-y-8">
          <div className="text-center max-w-md mx-auto">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#17231C] leading-snug">
              Every feedback helps. What can we improve on ?
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 sm:gap-4">
            {FEEDBACK_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => handleSelectCategory(category.id)}
                className="group flex flex-col items-center justify-center gap-3 rounded-2xl border border-[#DFD9CD] bg-[#FAF8F4] hover:bg-white hover:border-[#163828] hover:shadow-sm min-h-[138px] sm:min-h-[154px] px-3 py-5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163828]"
              >
                <div className="transition-transform duration-150 group-hover:scale-105">
                  <CategoryTileIcon id={category.id} />
                </div>
                <span className="text-sm font-medium text-[#314137] group-hover:text-[#163828]">
                  {category.label}
                </span>
              </button>
            ))}
          </div>

          <div className="text-center pt-1">
            <button
              type="button"
              onClick={() => {
                if (onBack) {
                  onBack();
                } else {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              className="text-sm font-bold text-[#17231C] hover:text-[#163828] underline-offset-4 hover:underline transition-colors px-4 py-1.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163828]"
            >
              Back
            </button>
          </div>
        </div>
      )}

      {(step === 'rating' || step === 'comment') && activeCategory && (
        <div className="relative">
          <button
            type="button"
            onClick={handleStepBack}
            aria-label="Back to feedback options"
            className="absolute left-0 top-0 p-2 -ml-2 rounded-full text-[#17231C] hover:bg-[#F7F5F0] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163828]"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div className="flex flex-col items-center text-center pt-2">
            <CategoryBadgeIllustration id={activeCategory.id} />

            {step === 'rating' && (
              <h2 className="mt-7 text-xl sm:text-2xl font-bold text-[#17231C]">
                {activeCategory.ratingPrompt}
              </h2>
            )}

            {/* 5-Star Rating Control */}
            <div
              role="radiogroup"
              aria-label={`Rate your ${activeCategory.label} experience`}
              className="mt-6 flex items-center justify-center gap-2.5 sm:gap-3.5"
              onMouseLeave={() => setHoveredRating(0)}
            >
              {[1, 2, 3, 4, 5].map((starValue) => {
                const isFilled = starValue <= displayedRating;
                return (
                  <button
                    key={starValue}
                    type="button"
                    role="radio"
                    aria-checked={rating === starValue}
                    aria-label={`${starValue} ${starValue === 1 ? 'star' : 'stars'}`}
                    onMouseEnter={() => setHoveredRating(starValue)}
                    onClick={() => handleSelectStar(starValue)}
                    className="p-1 rounded-full transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163828]"
                  >
                    <Star
                      className={`w-10 h-10 sm:w-11 sm:h-11 transition-colors ${
                        isFilled
                          ? 'fill-[#FACC15] text-[#FACC15]'
                          : 'fill-transparent text-[#243447]'
                      }`}
                      strokeWidth={1.6}
                    />
                  </button>
                );
              })}
            </div>

            {step === 'rating' ? (
              <button
                type="button"
                onClick={handleResetToCategories}
                className="mt-10 text-sm font-bold text-[#163828] hover:underline underline-offset-4 px-4 py-1.5 rounded-md"
              >
                Not now
              </button>
            ) : (
              <form onSubmit={handleSubmit} className="w-full mt-7 text-left space-y-4">
                <h2 className="text-lg sm:text-xl font-bold text-[#17231C] text-center">
                  What can we do to make your experience better?
                </h2>

                <div>
                  <label htmlFor="feedback-comment" className="sr-only">
                    Customer feedback
                  </label>
                  <textarea
                    id="feedback-comment"
                    rows={4}
                    maxLength={FEEDBACK_MAX_LENGTH}
                    value={comment}
                    onChange={(e) => setComment(clampFeedbackComment(e.target.value))}
                    placeholder={activeCategory.commentPlaceholder}
                    className="w-full rounded-2xl border border-[#DFD9CD] bg-[#FAF8F4] focus:bg-white px-4 py-3.5 text-sm text-[#17231C] placeholder:text-[#848D87] focus:outline-none focus:border-[#163828] resize-none transition-colors"
                  />
                  <p className="text-right text-xs text-[#7B867F] mt-1.5 tabular-nums">
                    {formatFeedbackCounter(comment)}
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-[#163828] hover:bg-[#1F4A35] text-white text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#163828]"
                >
                  Submit
                </button>

                <div className="text-center pt-1">
                  <button
                    type="button"
                    onClick={handleResetToCategories}
                    className="text-sm font-bold text-[#163828] hover:underline underline-offset-4 px-4 py-1.5 rounded-md"
                  >
                    Not now
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {step === 'submitted' && submittedRecord && (
        <div className="flex flex-col items-center text-center py-6 space-y-4">
          <div className="w-14 h-14 rounded-full bg-[#EDF3EE] text-[#163828] flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#5B6B61]">
              Feedback Received · {submittedRecord.reference}
            </p>
            <h2 className="text-2xl font-extrabold text-[#17231C] mt-1">
              Thank you for your feedback!
            </h2>
          </div>

          <div
            className="flex items-center justify-center gap-1.5"
            aria-label={`Rated ${submittedRecord.rating} out of 5 stars`}
          >
            {[1, 2, 3, 4, 5].map((value) => (
              <Star
                key={value}
                className={`w-6 h-6 ${
                  value <= submittedRecord.rating
                    ? 'fill-[#FACC15] text-[#FACC15]'
                    : 'fill-transparent text-[#CBD5CF]'
                }`}
                strokeWidth={1.6}
              />
            ))}
          </div>

          <p className="text-sm text-[#4D5E53] max-w-md leading-relaxed">
            Your <span className="font-semibold text-[#17231C]">{submittedRecord.categoryLabel}</span>{' '}
            rating of{' '}
            <span className="font-semibold text-[#17231C] tabular-nums">
              {submittedRecord.rating}/5
            </span>{' '}
            has been recorded.
            {submittedRecord.comment ? ` "${submittedRecord.comment}"` : ''}
          </p>

          <button
            type="button"
            onClick={handleResetToCategories}
            className="mt-2 px-6 py-3 rounded-full bg-[#163828] hover:bg-[#1F4A35] text-white text-sm font-semibold transition-colors"
          >
            Give More Feedback
          </button>
        </div>
      )}
    </div>
  );
}
