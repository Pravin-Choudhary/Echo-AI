"use client"

import { Button } from "@workspace/ui/components/button"
import { useMutation, useQuery } from  "convex/react"
import { api } from "@workspace/packages/_generated/api"

export default function Page() {
  const users = useQuery(api.user.getMany);
  const addUser = useMutation(api.user.add);
  
  return (
    <div className="flex flex-col items-center justify-center min-h-svh">
        <p>app/widget</p>
         <Button onClick={() => addUser()} >Add</Button>
        <div className="max-w-sm w-full">
            {JSON.stringify(users)}
        </div>
    </div>
  )
}
