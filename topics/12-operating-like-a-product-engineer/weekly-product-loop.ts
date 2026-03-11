type WeeklyLoop = {
  monday: string
  midweek: string
  friday: string
}

const loop: WeeklyLoop = {
  monday: "Review recent customer signals and restate the active problem clearly",
  midweek: "Check instrumentation and rollout assumptions on current work",
  friday: "Review shipped work against metrics and note next learning step",
}

console.log(loop.friday)
