import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'

const fields = [
  ['first_name', 'First name', 'text', 'given-name'],
  ['Surname', 'Surname', 'text', 'family-name'],
  ['username', 'Username', 'text', 'username'],
  ['email', 'Email', 'email', 'email'],
  ['password', 'Password', 'password', 'new-password'],
  ['confirm_password', 'Confirm password', 'password', 'new-password'],
]

export default function Register() {
  const navigate = useNavigate()
  const [message, setMessage] = useState('')

  async function submit(event) {
    event.preventDefault()
    const form = Object.fromEntries(new FormData(event.currentTarget))
    if (form.password !== form.confirm_password) {
      setMessage('Passwords do not match.')
      return
    }
    try {
      const response = await fetch('/api/register/', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: form.username, email: form.email, password: form.password, confirm_password: form.confirm_password }),
      })
      const result = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(Object.values(result).flat()[0] || 'Registration failed.')
      navigate('/login', { state: { registered: true } })
    } catch (error) {
      setMessage(error.message || 'Could not reach the server.')
    }
  }

  return (
    <div className="flex items-center justify-center py-6" style={{ minHeight: 'calc(100vh - 3rem)' }}>
    <div className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-semibold">Register</h1>
      <p className="mt-2 text-xs text-gray-600">First name and surname are not saved by the current registration API.</p>
      <form onSubmit={submit} className="mt-6 space-y-4">
        {fields.map(([name, label, type, autoComplete]) => (
          <label key={name} className="block text-sm font-medium">{label}
            <input name={name} type={type} autoComplete={autoComplete} required minLength={type === 'password' ? 8 : undefined}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" />
          </label>
        ))}
        {message && <p role="alert" className="text-sm text-amber-800">{message}</p>}
        <button className="w-full rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white">Create account</button>
      </form>
      <p className="mt-6 text-center text-sm">Already registered? <Link to="/login" className="font-semibold underline">Login</Link></p>
    </div>
    </div>
  )
}
