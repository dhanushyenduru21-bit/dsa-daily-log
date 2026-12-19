// Toast: small auto-hiding notification (3s).
import { useEffect, useState } from 'react'

export default function Toast({ show, message, type = 'success' }) {
  const [visible, setVisible] = useState(false)

  // When shown, show for 3 seconds then hide.
  useEffect(() => {
    if (show) {
      setVisible(true)
      const t = setTimeout(() => setVisible(false), 3000)
      return () => clearTimeout(t)
    }
  }, [show])

  if (!visible || !show) return null

  return (
    <div className={`toast show ${type}`} role="status" aria-live="polite">
      {message}
    </div>
  )
}
