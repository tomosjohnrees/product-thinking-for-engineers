type JourneyStep = {
  name: string
  completionRate: number
}

const onboardingJourney: JourneyStep[] = [
  { name: "Create workspace", completionRate: 0.94 },
  { name: "Verify domain", completionRate: 0.61 },
  { name: "Invite teammates", completionRate: 0.57 },
  { name: "Send first report", completionRate: 0.41 },
]

const biggestDrop = onboardingJourney
  .slice(1)
  .map((step, index) => ({
    step: step.name,
    drop: onboardingJourney[index].completionRate - step.completionRate,
  }))
  .sort((a, b) => b.drop - a.drop)[0]

console.log(biggestDrop)
