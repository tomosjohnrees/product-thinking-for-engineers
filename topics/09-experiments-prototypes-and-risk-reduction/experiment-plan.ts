type ExperimentPlan = {
  risk: "value" | "usability" | "feasibility"
  method: string
  successThreshold: string
}

const fakeDoorPlan: ExperimentPlan = {
  risk: "value",
  method: "Show import-from-ERP entry point and measure qualified interest",
  successThreshold: "At least 20 percent of target admins start the flow without additional prompting",
}

console.log(fakeDoorPlan)
