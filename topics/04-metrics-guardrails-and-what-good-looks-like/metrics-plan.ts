type MetricPlan = {
  primary: string
  leadingIndicators: string[]
  guardrails: string[]
}

const approvalFlowPlan: MetricPlan = {
  primary: "Median request approval time",
  leadingIndicators: ["Completion rate", "Time to first approver action"],
  guardrails: ["Incorrect approval rate", "Support tickets per 100 requests"],
}

console.log(approvalFlowPlan.primary)
