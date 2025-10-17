import { NextRequest, NextResponse } from 'next/server'

// Mock d’envoi de relance (remplacer par SMTP/Slack selon config tenant)
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}))
  // Ici: envoi email via SMTP ou Slack webhook
  return NextResponse.json({ ok: true, sent: body })
}


