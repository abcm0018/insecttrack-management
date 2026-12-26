import type { SightingSummary } from '../types/sighting';

export const mockSightings: SightingSummary[] = [
  {
    id: 'AV-0128',
    receivedAt: '2026-12-26T10:30:00Z',
    type: 'individual',
    location: 'Andújar',
    reviewStatus: 'pending_review',
  },
  {
    id: 'AV-0127',
    receivedAt: '2026-12-25T12:15:00Z',
    type: 'nest',
    location: 'Jaén',
    reviewStatus: 'validated',
  },
  {
    id: 'AV-0126',
    receivedAt: '2026-12-24T09:45:00Z',
    type: 'individual',
    location: 'Lahiguera',
    reviewStatus: 'pending_review',
  },
  {
    id: 'AV-0125',
    receivedAt: '2026-12-23T16:20:00Z',
    type: 'individual',
    location: 'Martos',
    reviewStatus: 'validated',
  },
];