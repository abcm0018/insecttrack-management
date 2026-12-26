import type {
  SightingDetail,
} from '../types/sighting';

export const mockSightings: SightingDetail[] = [
  {
    id: 'AV-0128',
    receivedAt: '2026-12-26T10:30:00Z',
    capturedAt: '2026-12-26T10:25:00Z',
    type: 'individual',
    location: 'Andújar',
    reviewStatus: 'pending_review',

    photoUrl: '/demo-sightings/AV-0128.jpg',

    coordinates: {
      latitude: 38.04,
      longitude: -4.05,
      accuracy: 10,
    },

    observations:
      'Ejemplar observado durante la mañana.',

    prediction: {
      species: 'Vespa orientalis',
      confidence: 0.94,
    },

    scientificIdentification: null,
    scientificNotes: null,
    tags: [],
  },

  {
    id: 'AV-0127',
    receivedAt: '2026-12-25T12:15:00Z',
    capturedAt: null,
    type: 'nest',
    location: 'Jaén',
    reviewStatus: 'validated',

    photoUrl: null,
    coordinates: null,

    observations:
      'Posible nido localizado en una zona exterior.',

    prediction: {
      species: 'Vespa orientalis',
      confidence: 0.89,
    },

    scientificIdentification: 'Vespa orientalis',
    scientificNotes: 'Identificación confirmada.',
    tags: [],
  },

  {
    id: 'AV-0126',
    receivedAt: '2026-12-24T09:45:00Z',
    capturedAt: null,
    type: 'individual',
    location: 'Lahiguera',
    reviewStatus: 'pending_review',

    photoUrl: null,
    coordinates: null,
    observations: null,
    prediction: null,
    scientificIdentification: null,
    scientificNotes: null,
    tags: [],
  },

  {
    id: 'AV-0125',
    receivedAt: '2026-12-23T16:20:00Z',
    capturedAt: null,
    type: 'individual',
    location: 'Martos',
    reviewStatus: 'validated',

    photoUrl: null,
    coordinates: null,
    observations: null,

    prediction: {
      species: 'Vespa orientalis',
      confidence: 0.97,
    },

    scientificIdentification: 'Vespa orientalis',
    scientificNotes: null,
    tags: [],
  },
];