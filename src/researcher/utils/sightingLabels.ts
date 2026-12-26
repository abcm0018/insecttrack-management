import type {
  SightingType,
  SightingReviewStatus,
} from '../../types/sighting';

export const SIGHTING_TYPE_LABELS:
  Record<SightingType, string> = {
    individual: 'Individuo',
    nest: 'Nido',
  };

export const SIGHTING_STATUS_CONFIG: Record<
  SightingReviewStatus,
  {
    label: string;
    color: 'warning' | 'success' | 'error';
  }
> = {
  pending_review: {
    label: 'Pendiente',
    color: 'warning',
  },
  validated: {
    label: 'Validado',
    color: 'success',
  },
  marked_for_discard: {
    label: 'Marcado para descarte',
    color: 'error',
  },
};