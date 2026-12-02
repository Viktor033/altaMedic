'use client';

import { useCallback, useEffect, useState } from 'react';
import type { CustomerOpinion, StarRatingValue } from '@/types/opinion';

const REVIEWS_STORAGE_KEY = 'altamedic:customer-reviews:v1';
const REVIEWS_SYNC_EVENT = 'altamedic:reviews-updated';
const MAX_STORED_REVIEWS = 50;

function isValidRating(value: unknown): value is StarRatingValue {
  return (
    typeof value === 'number' &&
    Number.isInteger(value) &&
    value >= 1 &&
    value <= 5
  );
}

function isValidStoredOpinion(value: unknown): value is CustomerOpinion {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.id === 'string' &&
    candidate.id.trim().length > 0 &&
    typeof candidate.authorName === 'string' &&
    candidate.authorName.trim().length > 0 &&
    typeof candidate.comment === 'string' &&
    candidate.comment.trim().length > 0 &&
    typeof candidate.dateLabel === 'string' &&
    candidate.dateLabel.trim().length > 0 &&
    isValidRating(candidate.rating) &&
    (candidate.organizationLocation === undefined ||
      typeof candidate.organizationLocation === 'string') &&
    (candidate.categoryTag === undefined ||
      typeof candidate.categoryTag === 'string')
  );
}

function readStoredReviews(): CustomerOpinion[] {
  if (typeof window === 'undefined') {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (!raw) {
      return [];
    }

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter(isValidStoredOpinion).slice(0, MAX_STORED_REVIEWS);
  } catch {
    return [];
  }
}

function writeStoredReviews(reviews: readonly CustomerOpinion[]): void {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    const capped = reviews.slice(0, MAX_STORED_REVIEWS);
    window.localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(capped));
    window.dispatchEvent(new Event(REVIEWS_SYNC_EVENT));
  } catch {
    // Gracefully ignore storage errors (e.g., private mode or quota exceeded)
  }
}

function mergeReviews(
  stored: readonly CustomerOpinion[],
  seed: readonly CustomerOpinion[]
): CustomerOpinion[] {
  const seenIds = new Set<string>();
  const merged: CustomerOpinion[] = [];

  for (const item of [...stored, ...seed]) {
    if (seenIds.has(item.id)) {
      continue;
    }
    seenIds.add(item.id);
    merged.push(item);
  }

  return merged;
}

export interface UseReviewsStorageResult {
  reviews: CustomerOpinion[];
  userSubmittedCount: number;
  isHydrated: boolean;
  addReview: (opinion: CustomerOpinion) => void;
}

/**
 * SSR-safe hook for persisting user-submitted Altamedic reviews in `localStorage`.
 * Always renders initial institutional seed data on the server and first client paint
 * to prevent hydration mismatches, then merges saved reviews post-hydration.
 */
export function useReviewsStorage(
  seedReviews: readonly CustomerOpinion[]
): UseReviewsStorageResult {
  const [userReviews, setUserReviews] = useState<CustomerOpinion[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const syncFromStorage = () => {
      setUserReviews(readStoredReviews());
      setIsHydrated(true);
    };

    syncFromStorage();

    const handleStorageEvent = (event: StorageEvent) => {
      if (event.key === null || event.key === REVIEWS_STORAGE_KEY) {
        syncFromStorage();
      }
    };

    window.addEventListener('storage', handleStorageEvent);
    window.addEventListener(REVIEWS_SYNC_EVENT, syncFromStorage);

    return () => {
      window.removeEventListener('storage', handleStorageEvent);
      window.removeEventListener(REVIEWS_SYNC_EVENT, syncFromStorage);
    };
  }, []);

  const addReview = useCallback((opinion: CustomerOpinion) => {
    const existing = readStoredReviews();
    const deduplicated = existing.filter((item) => item.id !== opinion.id);
    const next = [opinion, ...deduplicated].slice(0, MAX_STORED_REVIEWS);
    setUserReviews(next);
    writeStoredReviews(next);
  }, []);

  const reviews = mergeReviews(userReviews, seedReviews);

  return {
    reviews,
    userSubmittedCount: userReviews.length,
    isHydrated,
    addReview,
  };
}
