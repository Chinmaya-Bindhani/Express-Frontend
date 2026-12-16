import { FcGoogle } from "react-icons/fc"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface Signup1Props {
  heading?: string
  logo: {
    url: string
    src: string
    alt: string
    title?: string
  }
  signupText?: string
  googleText?: string
  loginText?: string
  loginUrl?: string
  onSubmit?: (event: React.FormEvent<HTMLFormElement>) => void
  onGoogleLogin?: () => void
  error?: string
  loading?: boolean
}

const Signup1 = ({
  heading,
  logo,
  googleText = "Sign up with Google",
  signupText = "Create an account",
  loginText = "Already have an account?",
  loginUrl = "/login",
  onSubmit,
  onGoogleLogin,
  error,
  loading = false,
}: Signup1Props) => {
  return (
    <section className="bg-muted h-screen">
      <div className="flex h-full items-center justify-center">
        <div className="border-muted bg-background flex w-full max-w-sm flex-col items-center gap-y-8 rounded-md border px-6 py-12 shadow-md">
          <div className="flex flex-col items-center gap-y-2">
            <div className="flex items-center gap-1 lg:justify-start">
              <a href={logo.url}>
                <img
                  src={logo.src}
                  alt={logo.alt}
                  title={logo.title}
                  className="h-10 dark:invert"
                />
              </a>
            </div>
            {heading && <h1 className="text-3xl font-semibold">{heading}</h1>}
          </div>

          <form onSubmit={onSubmit} className="flex w-full flex-col gap-8">
            <div className="flex flex-col gap-4">
              <Input name="username" type="text" placeholder="Username" autoComplete="username" required />
              <Input name="email" type="email" placeholder="Email" autoComplete="email" required />
              <Input name="password" type="password" placeholder="Password" autoComplete="new-password" required minLength={8} />
              <Input name="confirm_password" type="password" placeholder="Confirm password" autoComplete="new-password" required minLength={8} />

              {error && <p role="alert" className="text-sm text-red-700">{error}</p>}

              <div className="flex flex-col gap-4">
                <Button type="submit" className="mt-2 w-full" disabled={loading}>
                  {loading ? "Creating account…" : signupText}
                </Button>
                <Button type="button" variant="outline" className="w-full" onClick={onGoogleLogin}>
                  <FcGoogle className="mr-2 size-5" />
                  {googleText}
                </Button>
              </div>
            </div>
          </form>

          <div className="text-muted-foreground flex justify-center gap-1 text-sm">
            <p>{loginText}</p>
            <a href={loginUrl} className="text-primary font-medium hover:underline">
              Login
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export { Signup1 }

