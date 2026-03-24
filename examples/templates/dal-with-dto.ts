// app/lib/dal.ts — Data Access Layer with auth + DTOs
import 'server-only'
import { cache } from 'react'
import { cookies } from 'next/headers'
import { decrypt } from './session'

export const verifySession = cache(async () => {
  const session = (await cookies()).get('session')?.value
  const payload = await decrypt(session)
  if (!payload?.userId) return null
  return { userId: payload.userId, role: payload.role }
})

export const getUserDTO = cache(async (userId: number) => {
  const session = await verifySession()
  if (!session) return null

  const [row] = await sql`SELECT id, name, email, role FROM users WHERE id = ${userId}`
  return row as { id: number; name: string; email: string; role: string }
})
