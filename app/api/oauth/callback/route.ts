import { NextRequest, NextResponse } from 'next/server'

// Placeholder: réception du code OAuth Microsoft/Google
export async function GET(req: NextRequest) {
  const url = new URL(req.url)
  const code = url.searchParams.get('code')
  const state = url.searchParams.get('state')
  if (!code) return NextResponse.json({ error: 'code manquant' }, { status: 400 })

  // Ici: échanger le code contre des tokens via MS Graph/Google
  // et stocker chiffré en DB (AES-256-GCM)

  return NextResponse.json({ ok: true, state })
}


