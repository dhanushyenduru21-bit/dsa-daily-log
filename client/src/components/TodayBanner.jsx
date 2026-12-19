// TodayBanner: shows daily solved count with motivational message.
import { solvedToday } from '../utils/insights'

export default function TodayBanner({ problems }) {
  const solved = solvedToday(problems)

  if (solved > 0) {
    return (
      <div className="today-banner fire">
        You've solved {solved} today 🔥
      </div>
    )
  }

  return (
    <div className="today-banner">
      No problem logged today yet — keep the streak alive
    </div>
  )
}