import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function SignUpSuccessPage() {
  return (
    <div className="w-full rounded-lg border border-border bg-card p-8 shadow-lg text-center">
      <div className="mb-4 text-4xl">✓</div>
      <h1 className="mb-2 text-2xl font-bold text-foreground">
        Account created successfully!
      </h1>
      <p className="mb-6 text-muted-foreground">
        We've sent you a confirmation email. <strong>Please check your email (including spam/promotions folder)</strong> and click the verification link to activate your account.
      </p>
      <div className="mb-6 rounded-lg bg-blue-50 p-4 text-sm text-left text-blue-900">
        <p className="font-semibold mb-2">Next steps:</p>
        <ol className="list-decimal list-inside space-y-1">
          <li>Check your email for a message from Supabase</li>
          <li>Click the confirmation link in the email</li>
          <li>Return here and sign in with your credentials</li>
        </ol>
      </div>
      <Button asChild className="w-full">
        <Link href="/auth/login">Go to Login</Link>
      </Button>
    </div>
  )
}
