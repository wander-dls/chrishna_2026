"use client"

import { useEffect } from "react"

export default function AdminError({ error, reset }: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error("Admin dashboard errro: ", error)
  }, [error])
  return (
    <div className="space-y-4 p-6">

      <h2 className="text-xl font-semibold">Something went wrong</h2>
      <p className="text-destructive">{error.message}</p>

       <button onClick={() => reset()} className="rounded-md border px-4 py-2">Try again</button>
    </div>
  )
}
