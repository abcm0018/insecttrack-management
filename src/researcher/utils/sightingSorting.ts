import type { SightingSummary } from '../../types/sighting';

import {
  SIGHTING_TYPE_LABELS,
  SIGHTING_STATUS_CONFIG,
} from './sightingLabels';

export type SightingSortField = keyof SightingSummary;

export type SortDirection = 'asc' | 'desc';

export interface SightingSort {
  field: SightingSortField;
  direction: SortDirection;
}

export const INITIAL_SORT: SightingSort = {
  field: 'receivedAt',
  direction: 'desc',
};

const collator = new Intl.Collator('es', {
  sensitivity: 'base',
  numeric: true,
});

function compareSightings(
  a: SightingSummary,
  b: SightingSummary,
  field: SightingSortField,
): number {
  switch (field) {
    case 'receivedAt':
      return (
        Date.parse(a.receivedAt) -
        Date.parse(b.receivedAt)
      );

    case 'type':
      return collator.compare(
        SIGHTING_TYPE_LABELS[a.type],
        SIGHTING_TYPE_LABELS[b.type],
      );

    case 'reviewStatus':
      return collator.compare(
        SIGHTING_STATUS_CONFIG[a.reviewStatus].label,
        SIGHTING_STATUS_CONFIG[b.reviewStatus].label,
      );

    default:
      return collator.compare(a[field], b[field]);
  }
}

export function sortSightings(
  sightings: readonly SightingSummary[],
  sort: SightingSort,
): SightingSummary[] {
  return [...sightings].sort((a, b) => {
    const comparison = compareSightings(
      a,
      b,
      sort.field,
    );

    return sort.direction === 'asc'
      ? comparison
      : -comparison;
  });
}