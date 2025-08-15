"use client"


import { Button } from "@workspace/ui/components/button"
import { useMutation, useQuery , Authenticated , Unauthenticated } from  "convex/react"
import { api } from "@workspace/packages/_generated/api"
import { SignInButton, UserButton } from "@clerk/nextjs";

export default function Page() {
  const users = useQuery(api.user.getMany);
  const addUser = useMutation(api.user.add);

  return (
  <>
  <Authenticated>  
    <div className="flex flex-col items-center justify-center min-h-svh">
        <p>app/web</p>
        <UserButton/>
        <Button onClick={() => addUser()} >Add</Button>
        <div className="max-w-sm w-full">
            {JSON.stringify(users)}
        </div>
    </div>
  </Authenticated>
  <Unauthenticated>
    <p>Must be signed in!</p>
    <SignInButton>Sign in</SignInButton>
  </Unauthenticated>
  </>
  )
}
