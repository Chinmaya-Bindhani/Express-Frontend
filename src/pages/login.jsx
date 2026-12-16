import { useState } from 'react'
import { Link, useLocation, useNavigate, useOutletContext } from 'react-router-dom'
import { FcGoogle } from 'react-icons/fc'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export default function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const { setIsAuthenticated } = useOutletContext()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function submit(event) {
    event.preventDefault()
    setError('')
    setLoading(true)
    const form = Object.fromEntries(new FormData(event.currentTarget))

    try {
      const response = await fetch('/api/login/', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!response.ok) {
        throw new Error(response.status === 401
          ? 'Invalid email or password.'
          : 'Login failed. Please try again.')
      }
      setIsAuthenticated(true)
      navigate('/', { replace: true })
    } catch (reason) {
      setError(reason.message || 'Could not sign in.')
    } finally {
      setLoading(false)
    }
  }

  async function loginWithGoogle() {
    try {
      setError('')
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
      setError(reason.message || 'Could not start Google login.')
    }
  }

  return (
    <section className="bg-muted h-screen">
      <div className="flex h-full items-center justify-center">
        <div className="border-muted bg-background flex w-full max-w-sm flex-col items-center gap-y-8 rounded-md border px-6 py-12 shadow-md">
          <div className="flex flex-col items-center gap-y-2">
            <h1 className="text-3xl font-semibold">Login</h1>
          </div>

          {location.state?.registered && (
            <p role="status" className="w-full text-center text-sm text-green-700">
              Account created. You can log in now.
            </p>
          )}

          <form onSubmit={submit} className="flex w-full flex-col gap-8">
            <div className="flex flex-col gap-4">
              <Input name="email" type="email" placeholder="Email" autoComplete="email" required />
              <Input name="password" type="password" placeholder="Password" autoComplete="current-password" required />

              {error && <p role="alert" className="text-sm text-red-700">{error}</p>}

              <div className="flex flex-col gap-4">
                <Button type="submit" className="mt-2 w-full" disabled={loading}>
                  {loading ? 'Signing in…' : 'Login'}
                </Button>
                <Button type="button" variant="outline" className="w-full" onClick={loginWithGoogle}>
                  <FcGoogle className="mr-2 size-5" />
                  Continue with Google
                </Button>
              </div>
            </div>
          </form>

          <div className="text-muted-foreground flex justify-center gap-1 text-sm">
            <p>New here?</p>
            <Link to="/register" className="text-primary font-medium hover:underline">
              Register
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
