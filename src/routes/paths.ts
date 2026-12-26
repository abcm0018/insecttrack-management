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
    map: '/researcher/map',
    traps: '/researcher/traps',
    statistics: '/researcher/statistics',
    scientificManagement:
      '/researcher/scientific-management',
  },
} as const;