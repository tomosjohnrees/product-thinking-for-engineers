type RolloutCheck = {
  metric: string
  currentValue: number
  threshold: number
  status: "above" | "below"
}

const completionCheck: RolloutCheck = {
  metric: "First-week activation rate",
  currentValue: 43,
  threshold: 50,
  status: 43 >= 50 ? "above" : "below",
}

console.log(completionCheck)
