// Pure helpers to compute practice stats from problems (using solvedOn).

// Convert a date (YYYY-MM-DD or any parseable) to a local key "YYYY-MM-DD".
export function dateKey(date) {
  const d = date instanceof Date ? date : new Date(date)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

// All dates with at least one problem solved (or marked solved/revisit).
export function solvedDateKeys(problems) {
  const keys = new Set()
  for (const p of problems) {
    if (p.status === 'Solved' && p.solvedOn) {
      keys.add(dateKey(p.solvedOn))
    }
  }
  return [...keys]
}

// Map of dateKey -> number of problems solved that day.
export function solvedCountsByDay(problems) {
  const counts = {}
  for (const p of problems) {
    if (p.status === 'Solved' && p.solvedOn) {
      const k = dateKey(p.solvedOn)
      counts[k] = (counts[k] || 0) + 1
    }
  }
  return counts
}

// Problems solved today (local time).
export function solvedToday(problems) {
  const today = dateKey(new Date())
  return solvedCountsByDay(problems)[today] || 0
}

// Counts per topic, sorted largest first: [{ topic, count }].
export function topicCounts(problems) {
  const map = {}
  for (const p of problems) {
    const t = p.topic || 'Other'
    map[t] = (map[t] || 0) + 1
  }
  return Object.entries(map)
    .map(([topic, count]) => ({ topic, count }))
    .sort((a, b) => b.count - a.count)
}

// Counts per difficulty: [{ label: 'Easy'|'Medium'|'Hard', count }].
export function difficultyCounts(problems) {
  const counts = { Easy: 0, Medium: 0, Hard: 0 }
  for (const p of problems) {
    if (counts[p.difficulty] !== undefined) counts[p.difficulty]++
  }
  return [
    { label: 'Easy', count: counts.Easy },
    { label: 'Medium', count: counts.Medium },
    { label: 'Hard', count: counts.Hard },
  ]
}

// Sort unique dates ascending; used for streak math.
function sortedDates(keys) {
  return keys.sort()
}

// Current streak: consecutive days (ending today or yesterday) with activity.
export function currentStreak(problems) {
  const dates = sortedDates(solvedDateKeys(problems))
  if (dates.length === 0) return 0
  const set = new Set(dates)
  let streak = 0
  // walk back from the most recent day; allow "today" to not break the streak
  let cursor = new Date()
  const today = dateKey(cursor)
  let cursorKey = set.has(today) ? today : dateKey(new Date(Date.now() - 86400000))
  while (set.has(cursorKey)) {
    streak++
    const d = new Date(cursorKey + 'T00:00:00')
    d.setDate(d.getDate() - 1)
    cursorKey = dateKey(d)
  }
  return streak
}

// Longest streak: max run of consecutive days with activity.
export function longestStreak(problems) {
  const dates = sortedDates(solvedDateKeys(problems))
  if (dates.length === 0) return 0
  let best = 1
  let run = 1
  for (let i = 1; i < dates.length; i++) {
    const prev = new Date(dates[i - 1] + 'T00:00:00')
    const cur = new Date(dates[i] + 'T00:00:00')
    const diff = (cur - prev) / 86400000
    if (diff === 1) run++
    else run = 1
    if (run > best) best = run
  }
  return best
}

// Total problems solved.
export function totalSolved(problems) {
  return problems.filter((p) => p.status === 'Solved').length
}

// Solved in the last 7 days (including today).
export function solvedThisWeek(problems) {
  const cutoff = new Date()
  cutoff.setDate(cutoff.getDate() - 6) // 7 days total including today
  return solvedDateKeys(problems).filter((k) => k >= dateKey(cutoff)).length
}

// Number of problems with status 'Revisit'.
export function revisitCount(problems) {
  return problems.filter((p) => p.status === 'Revisit').length
}