// TopicBreakdown: horizontal bars per topic (largest first) plus difficulty split.
import { topicCounts, difficultyCounts } from '../utils/insights'
export default function TopicBreakdown({ problems }) {
  const topics = topicCounts(problems)
  const difficulties = difficultyCounts(problems)

  const maxCount = topics.length ? Math.max(...topics.map((t) => t.count)) : 0
  const maxDiff = Math.max(0, ...difficulties.map((d) => d.count))

  return (
    <div className="topic-breakdown card">
      <h3 className="section-title">Problems by Topic</h3>

      <div className="topic-bars">
        {topics.map(({ topic, count }) => (
          <div key={topic} className="topic-bar-row">
            <span className="topic-name">{topic}</span>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: `${maxCount ? (count / maxCount) * 100 : 0}%` }} />
            </div>
            <span className="topic-count">{count}</span>
          </div>
        ))}
        {topics.length === 0 && <p>No problems yet.</p>}
      </div>

      <div className="difficulty-split">
        <h4 className="difficulty-title">Difficulty split</h4>
        <div className="difficulty-bars">
          {difficulties.map((d) => (
            <div key={d.label} className="difficulty-row">
              <span className={`badge ${d.label.toLowerCase()}`}>{d.label}</span>
              <div className="bar-track small">
               <div
                  className={`bar-fill ${d.label.toLowerCase()}`}
                  style={{ width: `${maxDiff ? (d.count / maxDiff) * 100 : 0}%` }}
                />
              </div>
              <span className="topic-count">{d.count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}