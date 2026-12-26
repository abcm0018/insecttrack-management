import { mockSightings }
  from '../mocks/sightings.mock';

import type {
  SightingDetail,
  SightingReviewAction,
} from '../types/sighting';

let sightings: readonly SightingDetail[] = [
  ...mockSightings,
];

const listeners = new Set<() => void>();

export function getSightings() {
  return sightings;
}

export function subscribeSightings(
  listener: () => void,
) {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

export function reviewSighting(
  id: string,
  action: SightingReviewAction,
): void {
  const sighting = sightings.find(
    (item) => item.id === id,
  );

  if (!sighting) {
    throw new Error('Avistamiento no encontrado.');
  }

  if (sighting.reviewStatus === 'marked_for_discard') {
    throw new Error(
      'El avistamiento ya está marcado para descarte.',
    );
  }

  let updatedSighting: SightingDetail;

  if (action.type === 'discard') {
    const reason = action.reason.trim();

    if (!reason) {
      throw new Error(
        'Debes indicar un motivo de descarte.',
      );
    }

    updatedSighting = {
      ...sighting,
      reviewStatus: 'marked_for_discard',
      discardReason: reason,
      reviewedAt: new Date().toISOString(),
    };
  } else {
    if (
      !sighting.prediction?.species.trim() ||
      !sighting.photoUrl
    ) {
      throw new Error(
        'Se necesita una fotografía y una predicción para realizar la validación.',
      );
    }

    const species =
      action.type === 'correct'
        ? action.species.trim()
        : sighting.prediction.species;

    if (!species) {
      throw new Error(
        'Debes indicar una identificación científica.',
      );
    }

    updatedSighting = {
      ...sighting,
      reviewStatus: 'validated',
      scientificIdentification: species,
      scientificNotes: action.notes.trim() || null,
      tags: [
        ...new Set(
          action.tags
            .map((tag) => tag.trim())
            .filter(Boolean),
        ),
      ],
      reviewedAt: new Date().toISOString(),
    };
  }

  sightings = sightings.map((item) =>
    item.id === id ? updatedSighting : item,
  );

  listeners.forEach((listener) => listener());
}