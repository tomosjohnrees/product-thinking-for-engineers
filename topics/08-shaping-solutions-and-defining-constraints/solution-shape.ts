type SolutionShape = {
  inScope: string[]
  constraints: string[]
  nonGoals: string[]
}

const questionnaireAssist: SolutionShape = {
  inScope: ["Top 25 repeated questions", "Approved answer library", "Ownership metadata"],
  constraints: ["Ship in one quarter", "No CRM dependency in v1"],
  nonGoals: ["Generative drafting", "Customer-facing portal", "Multi-language support"],
}

console.log(questionnaireAssist.nonGoals.join(", "))
