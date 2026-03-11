type Bet = {
  name: string
  impact: number
  urgency: number
  confidence: number
  effort: number
}

const bets: Bet[] = [
  { name: "Fix domain verification failures", impact: 9, urgency: 8, confidence: 8, effort: 3 },
  { name: "Add custom dashboard themes", impact: 4, urgency: 2, confidence: 6, effort: 4 },
]

for (const bet of bets) {
  const score = (bet.impact * bet.urgency * bet.confidence) / bet.effort
  console.log(`${bet.name}: ${score.toFixed(1)}`)
}
