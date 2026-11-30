import { useState } from 'react'
import { Link, useLocation, useNavigate, useOutletContext } from 'react-router-dom'

const inputClass = 'mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm'

export default function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const { setIsAuthenticated } = useOutletContext()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function signIn(event) {
    event.preventDefault()
    setError('')
    setLoading(true)
    const form = Object.fromEntries(new FormData(event.currentTarget))
    try {
      const response = await fetch('/api/login/', {
        method: 'POST', credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!response.ok) throw new Error(response.status === 401 ? 'Invalid email or password.' : 'Login failed. Please try again.')
      setIsAuthenticated(true)
      navigate('/', { replace: true })
    } catch (reason) {
      setError(reason.message || 'Could not sign in.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex items-center justify-center py-6" style={{ minHeight: 'calc(100vh - 3rem)' }}>
    <div className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-semibold">Login</h1>
      {location.state?.registered && <p role="status" className="mt-3 text-sm text-green-700">Account created. You can log in now.</p>}
      <form onSubmit={signIn} className="mt-6 space-y-4">
        <label className="block text-sm font-medium">Email
          <input name="email" type="email" autoComplete="email" required className={inputClass} />
        </label>
        <label className="block text-sm font-medium">Password
          <input name="password" type="password" autoComplete="current-password" required className={inputClass} />
        </label>
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
        <button disabled={loading} className="w-full rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60">
          {loading ? 'Signing in…' : 'Login'}
        </button>
      </form>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <button type="button" disabled className="rounded-lg border border-gray-200 py-2 text-sm text-gray-500" aria-label="Google login coming soon">
          <span aria-hidden="true" className="mr-2 font-bold" style={{ background: 'conic-gradient(#4285f4 0 90deg,#34a853 90deg 180deg,#fbbc05 180deg 270deg,#ea4335 270deg)', backgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>G</span>Google
        </button>
        <button type="button" disabled className="rounded-lg border border-gray-200 py-2 text-sm text-gray-500" aria-label="Facebook login coming soon">
          <span aria-hidden="true" className="mr-2 inline-flex h-5 w-5 items-end justify-center rounded-full bg-[#1877f2] font-bold leading-none text-white">f</span>Facebook
        </button>
      </div>
      <p className="mt-6 text-center text-sm">New here? <Link to="/register" className="font-semibold underline">Register</Link></p>
    </div>
    </div>
  )
}
