type Opportunity = {
  name: string
  monthlyAffectedUsers: number
  painScore: number
  confidence: number
}

const stalledDispatch: Opportunity = {
  name: "Dispatch cutoff visibility",
  monthlyAffectedUsers: 420,
  painScore: 8,
  confidence: 0.7,
}

const roughPriority =
  stalledDispatch.monthlyAffectedUsers * stalledDispatch.painScore * stalledDispatch.confidence

console.log(`${stalledDispatch.name}: ${roughPriority}`)
