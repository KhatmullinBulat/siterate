export interface SiteReviewSummary {
  rating: number
  reviewsCount: number
}

const reviewSummaries: SiteReviewSummary[] = [
  {
    rating: 4.8,
    reviewsCount: 1284,
  },
  {
    rating: 4.6,
    reviewsCount: 943,
  },
  {
    rating: 4.7,
    reviewsCount: 711,
  },
  {
    rating: 4.9,
    reviewsCount: 2198,
  },
  {
    rating: 4.4,
    reviewsCount: 356,
  },
]

export const getSiteReviewSummary = (siteId: number | string): SiteReviewSummary => {
  const normalizedId = String(siteId)
  const charCodeSum = normalizedId
    .split('')
    .reduce((sum, char) => sum + char.charCodeAt(0), 0)

  return reviewSummaries[charCodeSum % reviewSummaries.length]
}
