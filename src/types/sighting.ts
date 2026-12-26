export type SightingType =
  | 'individual'
  | 'nest';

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

export interface SightingCoordinates {
  latitude: number;
  longitude: number;
  accuracy: number | null;
}

export interface SightingPrediction {
  species: string;
  confidence: number | null;
}

export interface SightingDetail extends SightingSummary {
  capturedAt: string | null;
  photoUrl: string | null;
  coordinates: SightingCoordinates | null;
  observations: string | null;
  prediction: SightingPrediction | null;
  scientificIdentification: string | null;
  scientificNotes: string | null;
  tags: string[];
  reviewedAt?: string;
  discardReason?: string | null;
}

export type SightingReviewAction =
  | {
      type: 'validate';
      notes: string;
      tags: string[];
    }
  | {
      type: 'correct';
      species: string;
      notes: string;
      tags: string[];
    }
  | {
      type: 'discard';
      reason: string;
    };