import { useEffect, useState } from 'react'
import { useNavigate, useOutletContext } from 'react-router-dom'

export default function GoogleCallback() {
  const navigate = useNavigate()
  const outletContext = useOutletContext()
  const [message, setMessage] = useState('Verifying Google login…')

  useEffect(() => {
    async function verifySession() {
      try {
        const response = await fetch('/api/me/', {
          credentials: 'include',
        })

        if (!response.ok) {
          throw new Error('Google authentication could not be verified.')
        }

        const user = await response.json()
        sessionStorage.setItem('express-bank-user', JSON.stringify(user))
        outletContext?.setIsAuthenticated?.(true)
        navigate('/', { replace: true })
      } catch (error) {
        setMessage(error.message || 'Google login failed.')
      }
    }

    verifySession()
  }, [navigate, outletContext])

  return (
    <section className="bg-muted flex h-screen items-center justify-center">
      <p role="status" className="rounded-md border bg-background px-6 py-4 text-sm shadow-md">
        {message}
      </p>
    </section>
  )
}

