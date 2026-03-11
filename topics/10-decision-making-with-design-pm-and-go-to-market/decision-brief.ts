type DecisionBrief = {
  decision: string
  options: string[]
  recommendation: string
  tradeoffs: string[]
}

const brief: DecisionBrief = {
  decision: "How should self-serve plan upgrades handle prorated billing?",
  options: ["Immediate prorated charge", "Charge on renewal", "Manual approval for annual plans"],
  recommendation: "Immediate proration for monthly plans, manual approval for annual in v1",
  tradeoffs: ["Faster activation", "Higher billing complexity", "Lower finance risk for annual contracts"],
}

console.log(brief.recommendation)
