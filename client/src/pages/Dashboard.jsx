// Dashboard page: loads problems, shows Navbar, StatsCards, Add problem button → ProblemModal.
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../api'
import Navbar from '../components/Navbar'
import StatsCards from '../components/StatsCards'
import ProblemList from '../components/ProblemList'
import ProblemModal from '../components/ProblemModal'
import Toast from '../components/Toast'

export default function Dashboard() {
  const navigate = useNavigate()
  const [problems, setProblems] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterTopic, setFilterTopic] = useState('')
  const [sortBy, setSortBy] = useState('newest')
  const [currentProblem, setCurrentProblem] = useState(null)
  const [isAdding, setIsAdding] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' })

  // Load problems (spinner only on the very first load)
  const loadProblems = async () => {
    try {
      const res = await api.get('/problems')
      setProblems(res.data)
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to load problems', 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadProblems() }, [])

  // Toast helper
  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type })
    setTimeout(() => setToast((t) => ({ ...t, show: false })), 3000)
  }

  // Filters & search
  const filteredProblems = problems
    .filter((p) => {
      const titleMatch = p.title.toLowerCase().includes(searchTerm.toLowerCase())
      const topicMatch = !filterTopic || p.topic === filterTopic
      return titleMatch && topicMatch
    })
    .sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.createdAt) - new Date(a.createdAt)
      if (sortBy === 'oldest') return new Date(a.createdAt) - new Date(b.createdAt)
      if (sortBy === 'difficulty') {
        const order = { Easy: 0, Medium: 1, Hard: 2 }
        return order[a.difficulty] - order[b.difficulty]
      }
      if (sortBy === 'timeSpent') return b.timeSpent - a.timeSpent
      return 0
    })

  const handleSearch = (e) => setSearchTerm(e.target.value)
  const handleFilter = (e) => setFilterTopic(e.target.value)
  const handleSort = (e) => setSortBy(e.target.value)

  // Open add modal
  const handleAdd = () => {
    setCurrentProblem(null)
    setIsAdding(true)
  }

  // Open edit modal
  const handleEdit = (problem) => {
    setCurrentProblem(problem)
    setIsEditing(true)
  }

  // Delete with confirmation
  const handleDelete = async (id) => {
    if (!window.confirm('Delete this problem?')) return
    try {
      await api.delete(`/problems/${id}`)
      showToast('Problem deleted', 'success')
      loadProblems()
    } catch (err) {
      showToast(err.response?.data?.message || 'Delete failed', 'error')
    }
  }

  // Close modal + refresh the list
  const handleClose = () => {
    setCurrentProblem(null)
    setIsAdding(false)
    setIsEditing(false)
    loadProblems()
  }

  // After a successful add/edit: show a message and close the modal
  const onSave = () => {
    showToast(currentProblem ? 'Problem updated' : 'Problem added', 'success')
    handleClose()
  }

  if (loading) {
    return <div className="loading">Loading…</div>
  }

  return (
    <div className="dashboard-container">
      <Navbar />
      <main className="page-content card">
        <div className="page-header">
          <h2>Problems</h2>
          <button className="btn btn-primary" onClick={handleAdd}>+ Add Problem</button>
        </div>

        {/* Stats */}
        <StatsCards problems={problems} />

        {/* Search & filters */}
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search by title…"
            value={searchTerm}
            onChange={handleSearch}
            className="form-input"
          />
          <select value={filterTopic} onChange={handleFilter} className="form-select">
            <option value="">All topics</option>
            {['Arrays','Strings','Linked List','Stack/Queue','Trees','Graphs','Dynamic Programming','Greedy','Binary Search','Hashing','Math','Other'].map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          <select value={sortBy} onChange={handleSort} className="form-select">
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="difficulty">Difficulty</option>
            <option value="timeSpent">Time spent</option>
          </select>
        </div>

        {/* Problem list */}
        <ProblemList
          problems={filteredProblems}
          onEditClick={handleEdit}
          onDeleteClick={handleDelete}
        />

        {/* Add/Edit modal – only shown when adding or editing */}
        {(isAdding || isEditing) && (
          <ProblemModal
            problem={currentProblem}
            onSave={onSave}
            onClose={handleClose}
            loading={false}
          />
        )}

        {/* Toast */}
        <Toast {...toast} />
      </main>
    </div>
  )
}