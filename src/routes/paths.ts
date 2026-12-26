export const PORTAL_PATHS = {
  admin: {
    dashboard: '/admin',
    users: '/admin/users',
    discarded: '/admin/discarded',
    activity: '/admin/activity',
  },

  researcher: {
    dashboard: '/researcher',
    sightings: '/researcher/sightings',
    sightingDetail: '/researcher/sightings/:sightingId',
    map: '/researcher/map',
    traps: '/researcher/traps',
    statistics: '/researcher/statistics',
    scientificManagement:
      '/researcher/scientific-management',
  },
} as const;

export function getSightingDetailPath(
  sightingId: string,
): string {
  return `${PORTAL_PATHS.researcher.sightings}/${encodeURIComponent(sightingId)}`;
}