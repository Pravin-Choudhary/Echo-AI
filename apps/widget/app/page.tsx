"use client"

import { Button } from "@workspace/ui/components/button"
import { useQuery } from  "convex/react"
import { api } from "@workspace/packages/_generated/api"

export default function Page() {
  const users = useQuery(api.user.getMany);
  return (
    <div className="flex flex-col items-center justify-center min-h-svh">
        <p>app/widget</p>
        <div className="max-w-sm w-full">
            {JSON.stringify(users)}
        </div>
    </div>
  )
}
