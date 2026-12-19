// Top navigation: app title, greeting, theme toggle, logout.
import { useNavigate } from 'react-router-dom'
import { useTheme } from '../hooks/useTheme'

export default function Navbar() {
  const navigate = useNavigate()
  const { theme, toggleTheme } = useTheme()
  const user = JSON.parse(localStorage.getItem('user') || 'null')

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <nav className="navbar">
      <strong className="navbar-title">DSA Daily Log</strong>
      <div className="navbar-actions">
        {user && <span className="navbar-user">Hi, {user.name}</span>}
        <button
          className="btn btn-secondary btn-icon"
          onClick={toggleTheme}
          aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
        <button className="btn btn-secondary" onClick={logout}>Logout</button>
      </div>
    </nav>
  )
}
