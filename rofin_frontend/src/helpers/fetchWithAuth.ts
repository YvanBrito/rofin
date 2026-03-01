import { signOut } from 'next-auth/react'

export async function fetchWithAuth(input: RequestInfo, init?: RequestInit) {
  const res = await fetch(input, init)

  if (!res.ok) {
    if (res.status === 403) {
      signOut()
    }
    throw new Error((await res.json()).error)
  }

  return res
}
