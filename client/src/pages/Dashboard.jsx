// Dashboard placeholder, shows the logged-in user's name and a Logout button
import { useNavigate } from 'react-router-dom'

export default function Dashboard() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || 'null')

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <div className="dashboard">
      <h2>Welcome, {user ? user.name : 'user'}</h2>
      <button onClick={handleLogout}>Logout</button>
    </div>
  )
}