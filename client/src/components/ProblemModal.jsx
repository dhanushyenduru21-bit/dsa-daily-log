// Modal for adding / editing a problem.
import { useState, useEffect } from 'react'
import { api } from '../api'
import { TOPICS } from '../utils/constants'

const DIFFICULTIES = ['Easy', 'Medium', 'Hard']
const STATUSES = ['Solved', 'Attempted', 'Revisit']

const EMPTY = {
  title: '', link: '', topic: '', difficulty: 'Easy',
  status: 'Solved', timeSpent: '', notes: '',
}

export default function ProblemModal({ problem = null, onSave, onClose, loading }) {
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [isSaving, setIsSaving] = useState(false)

  // Fill form when editing
  useEffect(() => {
    if (problem) {
      setForm({
        title: problem.title || '',
        link: problem.link || '',
        topic: problem.topic || '',
        difficulty: problem.difficulty || 'Easy',
        status: problem.status || 'Solved',
        timeSpent: problem.timeSpent ?? '',
        notes: problem.notes || '',
      })
    } else {
      setForm(EMPTY)
    }
  }, [problem])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    // clear errors for this field
    setErrors((prev) => ({ ...prev, [name]: '' }))
    setServerError('')
  }

  const validate = () => {
    const newErrors = {}
    if (!form.title.trim()) newErrors.title = 'Title is required'
    if (!form.topic) newErrors.topic = 'Topic is required'
    if (!DIFFICULTIES.includes(form.difficulty)) newErrors.difficulty = 'Difficulty is required'
    if (!STATUSES.includes(form.status)) newErrors.status = 'Status is required'
    const minutes = Number(form.timeSpent)
    if (form.timeSpent !== '' && (!Number.isFinite(minutes) || minutes < 0)) {
      newErrors.timeSpent = 'Time spent must not be negative'
    }
    if (form.notes.length > 1000) newErrors.notes = 'Notes max 1000 characters'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setIsSaving(true)
    setServerError('')
    try {
      const payload = {
        ...form,
        timeSpent: form.timeSpent === '' ? 0 : Number(form.timeSpent),
      }
      if (problem) {
        await api.put(`/problems/${problem._id}`, payload)
      } else {
        await api.post('/problems', payload)
      }
      onSave()
      onClose()
    } catch (err) {
      setServerError(err.response?.data?.message || 'Failed to save problem')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <h2>{problem ? 'Edit Problem' : 'Add Problem'}</h2>
        <form onSubmit={handleSubmit}>
          {serverError && <p className="modal-error">{serverError}</p>}

          <label>
            Title *
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Two Sum"
            />
            {errors.title && <span className="field-error">{errors.title}</span>}
          </label>

          <label>
            Link
            <input
              name="link"
              value={form.link}
              onChange={handleChange}
              placeholder="https://leetcode.com/..."
            />
          </label>

          <label>
            Topic *
            <select name="topic" value={form.topic} onChange={handleChange}>
              <option value="">— choose —</option>
              {TOPICS.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
            {errors.topic && <span className="field-error">{errors.topic}</span>}
          </label>

          <label>
            Difficulty *
            <select name="difficulty" value={form.difficulty} onChange={handleChange}>
              {DIFFICULTIES.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
            {errors.difficulty && <span className="field-error">{errors.difficulty}</span>}
          </label>

          <label>
            Status *
            <select name="status" value={form.status} onChange={handleChange}>
              {STATUSES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            {errors.status && <span className="field-error">{errors.status}</span>}
          </label>

          <label>
            Time spent (minutes)
            <input
              name="timeSpent"
              type="number"
              value={form.timeSpent}
              onChange={handleChange}
              min="0"
              placeholder="0"
            />
            {errors.timeSpent && <span className="field-error">{errors.timeSpent}</span>}
          </label>

          <label>
            Notes ({form.notes.length}/1000)
            <textarea
              name="notes"
              value={form.notes}
              onChange={handleChange}
              rows="3"
              placeholder="What did you learn?"
              maxLength={1000}
            />
            {errors.notes && <span className="field-error">{errors.notes}</span>}
          </label>

          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={isSaving || loading}>
              {isSaving ? 'Saving…' : problem ? 'Update' : 'Add'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
