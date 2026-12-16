import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Signup1 } from '@/components/ui/signup-1'

export default function Register() {
  const navigate = useNavigate()
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  async function submit(event) {
    event.preventDefault()
    setMessage('')
    setLoading(true)

    const form = Object.fromEntries(new FormData(event.currentTarget))
    if (form.password !== form.confirm_password) {
      setMessage('Passwords do not match.')
      setLoading(false)
      return
    }

    try {
      const response = await fetch('/api/register/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const result = await response.json().catch(() => ({}))
      if (!response.ok) {
        throw new Error(Object.values(result).flat()[0] || 'Registration failed.')
      }
      navigate('/login', { state: { registered: true } })
    } catch (error) {
      setMessage(error.message || 'Could not reach the server.')
    } finally {
      setLoading(false)
    }
  }

  async function loginWithGoogle() {
    try {
      setMessage('')
      const response = await fetch('/api/csrf/', { credentials: 'include' })
      if (!response.ok) throw new Error('Could not start Google login.')
      const { csrfToken } = await response.json()

      const form = document.createElement('form')
      form.method = 'POST'
      form.action = '/login/google-oauth2/'

      const token = document.createElement('input')
      token.type = 'hidden'
      token.name = 'csrfmiddlewaretoken'
      token.value = csrfToken

      form.appendChild(token)
      document.body.appendChild(form)
      form.submit()
    } catch (reason) {
      setMessage(reason.message || 'Could not start Google login.')
    }
  }

  return (
    <Signup1
      heading="Create an account"
      logo={{
        url: '/',
        src: '/vite.svg',
        alt: 'Express Bank',
        title: 'Express Bank',
      }}
      loginUrl="/login"
      onSubmit={submit}
      onGoogleLogin={loginWithGoogle}
      error={message}
      loading={loading}
    />
  )
}
