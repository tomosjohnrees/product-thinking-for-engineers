type JobStory = {
  actor: string
  situation: string
  motivation: string
  desiredOutcome: string
}

const revenueReviewJob: JobStory = {
  actor: "Regional sales manager",
  situation: "When Monday pipeline review starts in 15 minutes",
  motivation: "I need the forecast split by territory and rep",
  desiredOutcome: "So I can spot risk and explain it without stitching data together by hand",
}

console.log(`${revenueReviewJob.actor}: ${revenueReviewJob.desiredOutcome}`)
