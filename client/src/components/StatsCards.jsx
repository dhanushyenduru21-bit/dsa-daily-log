// Five stat cards computed from problem data via utils/stats.js
import { totalSolved, currentStreak, longestStreak, solvedThisWeek, revisitCount } from '../utils/stats'

export default function StatsCards({ problems }) {
  const stats = [
    { label: 'Total Solved', value: totalSolved(problems) },
    { label: 'Current Streak', value: currentStreak(problems) },
    { label: 'Longest Streak', value: longestStreak(problems) },
    { label: 'Solved This Week', value: solvedThisWeek(problems) },
    { label: 'Revisits', value: revisitCount(problems) },
  ]

  return (
    <div className="stats-grid">
      {stats.map((s) => (
        <div key={s.label} className="card stat-card">
          <div className="stat-value">{s.value}</div>
          <div className="stat-label">{s.label}</div>
        </div>
      ))}
    </div>
  )
}
