import type {
  SightingSummary,
  SightingType,
  SightingReviewStatus,
} from '../../types/sighting';

export interface SightingFilterValues {
  search: string;
  type: SightingType | 'all';
  reviewStatus: SightingReviewStatus | 'all';
  dateFrom: string;
  dateTo: string;
}

export const INITIAL_FILTERS: SightingFilterValues = {
  search: '',
  type: 'all',
  reviewStatus: 'all',
  dateFrom: '',
  dateTo: '',
};

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim();
}

const dateFormatter = new Intl.DateTimeFormat(
  'sv-SE',
  {
    timeZone: 'Europe/Madrid',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  },
);

export function countActiveFilters(
  filters: SightingFilterValues,
): number {
  return (
    Number(Boolean(filters.search.trim())) +
    Number(filters.type !== 'all') +
    Number(filters.reviewStatus !== 'all') +
    Number(Boolean(filters.dateFrom)) +
    Number(Boolean(filters.dateTo))
  );
}

export function filterSightings(
  sightings: readonly SightingSummary[],
  filters: SightingFilterValues,
): SightingSummary[] {
  const query = normalizeText(filters.search);

  return sightings.filter((sighting) => {
    const matchesSearch =
      normalizeText(sighting.id).includes(query) ||
      normalizeText(sighting.location).includes(query);

    const matchesType =
      filters.type === 'all' ||
      sighting.type === filters.type;

    const matchesStatus =
      filters.reviewStatus === 'all'
        ? sighting.reviewStatus !== 'marked_for_discard'
        : sighting.reviewStatus === filters.reviewStatus;

    const receivedDate = dateFormatter.format(
      new Date(sighting.receivedAt),
    );

    const matchesDateFrom =
      !filters.dateFrom ||
      receivedDate >= filters.dateFrom;

    const matchesDateTo =
      !filters.dateTo ||
      receivedDate <= filters.dateTo;

    return (
      matchesSearch &&
      matchesType &&
      matchesStatus &&
      matchesDateFrom &&
      matchesDateTo
    );
  });
}