import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function AuthErrorPage() {
  return (
    <div className="w-full rounded-lg border border-border bg-card p-8 shadow-lg text-center">
      <div className="mb-4 text-4xl">✕</div>
      <h1 className="mb-2 text-2xl font-bold text-destructive">
        Authentication Error
      </h1>
      <p className="mb-6 text-muted-foreground">
        Something went wrong with your authentication. Please try again.
      </p>
      <Button asChild className="w-full">
        <Link href="/auth/login">Back to Login</Link>
      </Button>
    </div>
  )
}
