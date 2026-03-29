import { NextRequest, NextResponse } from 'next/server'
import { db, initDB } from '@/lib/db'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { email, name, company } = body

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'A valid email address is required.' }, { status: 400 })
    }

    await initDB()

    await db().execute({
      sql: 'INSERT INTO waitlist (email, name, company) VALUES (?, ?, ?)',
      args: [email.toLowerCase().trim(), name?.trim() || null, company?.trim() || null],
    })

    return NextResponse.json({ success: true, message: "You're on the list! We'll be in touch soon." })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err)
    if (message.includes('UNIQUE constraint')) {
      return NextResponse.json({ error: 'This email is already registered.' }, { status: 409 })
    }
    console.error('[waitlist]', err)
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 })
  }
}
