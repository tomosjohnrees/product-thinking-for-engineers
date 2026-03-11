type FeatureReview = {
  name: string
  shippedStoryPoints: number
  weeklyActiveUsersDelta: number
  medianTaskTimeDeltaMinutes: number
}

const reviews: FeatureReview[] = [
  {
    name: "Saved dashboard filters",
    shippedStoryPoints: 34,
    weeklyActiveUsersDelta: 2,
    medianTaskTimeDeltaMinutes: -1,
  },
  {
    name: "Alert routing by team",
    shippedStoryPoints: 13,
    weeklyActiveUsersDelta: 18,
    medianTaskTimeDeltaMinutes: -12,
  },
]

for (const review of reviews) {
  const createdValue =
    review.weeklyActiveUsersDelta > 10 || review.medianTaskTimeDeltaMinutes < -5

  console.log(
    `${review.name}: ${createdValue ? "outcome signal" : "mostly output signal"}`
  )
}
