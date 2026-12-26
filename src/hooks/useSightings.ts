import { useSyncExternalStore } from 'react';

import {
  getSightings,
  subscribeSightings,
} from '../services/sightings.service';

export default function useSightings() {
  return useSyncExternalStore(
    subscribeSightings,
    getSightings,
  );
}