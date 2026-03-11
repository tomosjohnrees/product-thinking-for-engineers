type EvidenceNote = {
  source: "support" | "call" | "analytics" | "logs"
  signal: string
  strength: number
}

const evidence: EvidenceNote[] = [
  { source: "support", signal: "Domain verification confusion", strength: 7 },
  { source: "analytics", signal: "Drop-off at verification step", strength: 9 },
  { source: "logs", signal: "Retry spikes on DNS validation", strength: 8 },
]

const combinedStrength = evidence.reduce((sum, note) => sum + note.strength, 0)
console.log(combinedStrength)
