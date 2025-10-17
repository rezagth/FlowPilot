import { NextRequest, NextResponse } from 'next/server'
import { sendMail } from '@/lib/msgraph'

export async function POST(req: NextRequest) {
  const auth = req.headers.get('authorization') || ''
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : ''
  if (!token) return NextResponse.json({ error: 'Bearer token requis' }, { status: 401 })
  const { to, subject, html } = await req.json().catch(() => ({}))
  if (!to || !subject || !html) {
    return NextResponse.json({ error: 'to, subject, html requis' }, { status: 400 })
  }
  try {
    const data = await sendMail(token, to, subject, html)
    return NextResponse.json({ ok: true, data })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 502 })
  }
}


