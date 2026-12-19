// Helper functions for the dashboard insights (today banner, calendar, topic chart).

// Local date as "YYYY-MM-DD" so days match the user's own time zone
export const dayKey = (date) => new Date(date).toLocaleDateString('en-CA')

// How many problems were solved today
export const solvedToday = (problems) => {
  const today = dayKey(new Date())
  return problems.filter((p) => dayKey(p.solvedOn || p.createdAt) === today).length
}

// { "YYYY-MM-DD": count } for the streak calendar
export const solvedCountsByDay = (problems) => {
  const counts = {}
  problems.forEach((p) => {
    const key = dayKey(p.solvedOn || p.createdAt)
    counts[key] = (counts[key] || 0) + 1
  })
  return counts
}

// [{ topic, count }] sorted largest first
export const topicCounts = (problems) => {
  const counts = {}
  problems.forEach((p) => {
    counts[p.topic] = (counts[p.topic] || 0) + 1
  })
  return Object.entries(counts)
    .map(([topic, count]) => ({ topic, count }))
    .sort((a, b) => b.count - a.count)
}

// [{ label, count }] for Easy / Medium / Hard
export const difficultyCounts = (problems) =>
  ['Easy', 'Medium', 'Hard'].map((label) => ({
    label,
    count: problems.filter((p) => p.difficulty === label).length,
  }))