import { NextRequest, NextResponse } from 'next/server'

export const runtime = 'nodejs'

export async function POST(req: NextRequest) {
  const tenant = req.headers.get('x-tenant') || 'app'
  const contentType = req.headers.get('content-type') || ''
  if (!contentType.includes('multipart/form-data')) {
    return NextResponse.json({ error: 'multipart/form-data requis' }, { status: 400 })
  }

  const form = await req.formData()
  const file = form.get('file') as File | null
  if (!file) {
    return NextResponse.json({ error: 'Fichier audio manquant' }, { status: 400 })
  }

  const whisperUrl = process.env.WHISPER_BASE_URL || 'http://localhost:9002'

  const body = new FormData()
  body.append('audio_file', file)

  const r = await fetch(`${whisperUrl}/asr?task=transcribe&language=fr`, {
    method: 'POST',
    body,
  })

  if (!r.ok) {
    const text = await r.text()
    return NextResponse.json({ error: 'Transcription échouée', details: text }, { status: 502 })
  }
  const data = await r.json()

  return NextResponse.json({ tenant, text: data.text })
}


