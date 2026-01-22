import React from "react"
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-background via-background to-muted p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Notes</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Secure note-taking with Supabase
          </p>
        </div>
        {children}
      </div>
    </div>
  )
}
