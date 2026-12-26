const pendingReview = 24;
const validated = 96;
const discarded = 8;

export const mockResearcherDashboard = {
  total: pendingReview + validated + discarded,
  pendingReview,
  validated,
  discarded,
};