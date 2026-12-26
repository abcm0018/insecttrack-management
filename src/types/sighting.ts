export type SightingType = 'individual' | 'nest';

export type SightingReviewStatus =
  | 'pending_review'
  | 'validated'
  | 'marked_for_discard';

export interface SightingSummary {
  id: string;
  receivedAt: string;
  type: SightingType;
  location: string;
  reviewStatus: SightingReviewStatus;
}