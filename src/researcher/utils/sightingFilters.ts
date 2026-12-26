import type {
  SightingSummary,
  SightingType,
  SightingReviewStatus,
} from '../../types/sighting';

export interface SightingFilterValues {
  type: SightingType | 'all';
  reviewStatus: SightingReviewStatus | 'all';
  dateFrom: string;
  dateTo: string;
}

export const INITIAL_FILTERS: SightingFilterValues = {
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

const dateFormatter = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Europe/Madrid',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

export function filterSightings(
  sightings: readonly SightingSummary[],
  search: string,
  filters: SightingFilterValues,
): SightingSummary[] {
  const query = normalizeText(search);

  return sightings
    .filter((sighting) => {
      const matchesSearch =
        normalizeText(sighting.id).includes(query) ||
        normalizeText(sighting.location).includes(query);

      const matchesType =
        filters.type === 'all' ||
        sighting.type === filters.type;

      const matchesStatus =
        filters.reviewStatus === 'all' ||
        sighting.reviewStatus === filters.reviewStatus;

      const receivedDate = dateFormatter.format(
        new Date(sighting.receivedAt)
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
    })
    .sort(
      (a, b) =>
        Date.parse(b.receivedAt) - Date.parse(a.receivedAt)
    );
}