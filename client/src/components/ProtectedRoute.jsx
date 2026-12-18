// Protected route: lets the user through only if a token exists in localStorage,
// otherwise redirects to /login
import { Navigate, Outlet } from 'react-router-dom'

export default function ProtectedRoute() {
  const token = localStorage.getItem('token')
  return token ? <Outlet /> : <Navigate to="/login" replace />
}