// StreakCalendar: GitHub-style grid of the last 12 weeks (7 rows × 12 cols).
// Each square is shaded by how many problems were solved that day (0, 1, 2, 3+).
import { solvedCountsByDay } from '../utils/stats'

const TOTAL_WEEKS = 12

export default function StreakCalendar({ problems }) {
  const countsByDay = solvedCountsByDay(problems)

  // Today at midnight, local time.
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  // Start = today minus 12 weeks minus 6 days (83 days back).
  const start = new Date(today)
  start.setDate(start.getDate() - (TOTAL_WEEKS * 7 - 1))

  const shade = (count) => {
    if (count === 0) return 'level-0'
    if (count === 1) return 'level-1'
    if (count === 2) return 'level-2'
    return 'level-3'
  }

  const fmt = (d) =>
    d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })

  const cells = []
  // 12 columns, each a day-of-week column; rows = Monday..Sunday.
  for (let col = 0; col < TOTAL_WEEKS; col++) {
    for (let row = 0; row < 7; row++) {
      const d = new Date(start)
      d.setDate(start.getDate() + col * 7 + row)
      const key = d.toISOString().slice(0, 10)
      const count = countsByDay[key] || 0
      cells.push(
        <div
          key={key}
          className={`calendar-day ${shade(count)}`}
          title={`${fmt(d)} — ${count} solved`}
        />
      )
    }
  }

  return (
    <div className="streak-calendar card">
      <h3 className="section-title">Streak Calendar</h3>
      <div className="calendar-wrap">
        <div className="calendar-grid">{cells}</div>
      </div>
      <div className="calendar-legend">
        <span>Less</span>
        <span className={`legend-swatch level-0`} />
        <span className={`legend-swatch level-1`} />
        <span className={`legend-swatch level-2`} />
        <span className={`legend-swatch level-3`} />
        <span>More</span>
      </div>
    </div>
  )
}