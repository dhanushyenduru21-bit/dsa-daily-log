// Problem list component: renders each problem row with actions.
import { useState } from 'react'
import { api } from '../api'

export default function ProblemList({ problems, onEditClick, onDeleteClick, onRevisitClick }) {
  const [expandedId, setExpandedId] = useState(null)

  if (!problems.length) {
    return (
      <div className="card empty-state">
        <div className="empty-icon">📝</div>
        <h3>No problems yet</h3>
        <p>Add your first problem to start tracking your DSA practice.</p>
      </div>
    )
  }

  const handleRevisit = async (problem) => {
    const newStatus = problem.status === 'Revisit' ? 'Solved' : 'Revisit'
    await onRevisitClick(problem._id, newStatus)
  }

  const formatDate = (dateStr) => {
    if (!dateStr) return '—'
    const d = new Date(dateStr)
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
  }

  return (
    <div className="problem-list card">
      <div className="table-header">
        <span>Title</span>
        <span>Topic</span>
        <span>Date</span>
        <span>Time</span>
        <span>Difficulty</span>
        <span>Status</span>
        <span>Actions</span>
      </div>

      {problems.map((p) => (
        <>
          <div key={p._id} className="table-row" onClick={() => setExpandedId(expandedId === p._id ? null : p._id)}>
            <div className="title-cell">
              {p.link ? (
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="problem-title"
                >
                  {p.title}
                </a>
              ) : (
                <span className="problem-title">{p.title}</span>
              )}
            </div>

            <div className="topic-cell">{p.topic}</div>
            <div className="date-cell">{formatDate(p.solvedOn)}</div>
            <div className="time-cell">{p.timeSpent} min</div>

            <div className="difficulty-cell">
              <span className={`badge ${p.difficulty.toLowerCase()}`}>{p.difficulty}</span>
            </div>

            <div className="status-cell">
              <span className="status-badge">{p.status}</span>
            </div>

            <div className="actions-cell">
              <button
                className="btn btn-secondary btn-sm"
                onClick={(e) => {
                  e.stopPropagation()
                  handleRevisit(p)
                }}
                title={p.status === 'Revisit' ? 'Mark as Solved' : 'Mark as Revisit'}
              >
                {p.status === 'Revisit' ? '↩️' : '🔁'}
              </button>
              <button
                className="btn btn-secondary btn-sm"
                onClick={(e) => {
                  e.stopPropagation()
                  onEditClick(p)
                }}
                title="Edit"
              >
                ✏️
              </button>
              <button
                className="btn btn-danger btn-sm"
                onClick={(e) => {
                  e.stopPropagation()
                  onDeleteClick(p._id)
                }}
                title="Delete"
              >
                🗑️
              </button>
            </div>
          </div>

          {/* Expanded notes row */}
          {expandedId === p._id && p.notes && (
            <div key={`notes-${p._id}`} className="notes-row">
              <div className="notes-content">
                <strong>Notes:</strong> {p.notes}
              </div>
            </div>
          )}
        </>
      ))}
    </div>
  )
}
