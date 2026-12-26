export const PORTAL_PATHS = {
admin: {
    dashboard: '/admin',
    users: '/admin/users',
    blocks: '/admin/blocks',
    traps: '/admin/traps',
    discarded: '/admin/discarded',
    activity: '/admin/activity',
},
    researcher: {
    dashboard: '/researcher',
    sightings: '/researcher/sightings',
    map: '/researcher/map',
    categories: '/researcher/categories',
    statistics: '/researcher/statistics',
    export: '/researcher/export',
  },
} as const;