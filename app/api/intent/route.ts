import { NextRequest, NextResponse } from 'next/server'

export const runtime = 'nodejs'

// Appelle un service LLM local (Ollama + Mistral ou LLaMA) pour parser intent/slots
export async function POST(req: NextRequest) {
  const tenant = req.headers.get('x-tenant') || 'app'
  const { text } = await req.json().catch(() => ({ text: '' }))
  if (!text) return NextResponse.json({ error: 'texte requis' }, { status: 400 })

  const ollama = process.env.OLLAMA_BASE_URL || 'http://localhost:11434'
  const prompt = buildNLUPrompt(text)

  const r = await fetch(`${ollama}/api/generate`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ model: 'mistral:7b-instruct-q4_K_M', prompt, stream: false })
  })
  if (!r.ok) {
    const t = await r.text()
    return NextResponse.json({ error: 'LLM erreur', details: t }, { status: 502 })
  }
  const data = await r.json()
  let parsed: unknown
  try {
    parsed = JSON.parse(data.response)
  } catch {
    return NextResponse.json({ error: 'Réponse LLM non JSON', raw: data.response }, { status: 502 })
  }
  return NextResponse.json({ tenant, nlu: parsed })
}

function buildNLUPrompt(text: string) {
  return `Tu es un extracteur d'intentions pour gestion d'entreprise. Rends STRICTEMENT un JSON.
Texte: "${text}"
Schéma JSON attendu:
{
  "intent": string, // ex: "create_invoice", "send_email", "list_files"
  "slots": object,  // paramètres: { client, montant, échéance, email, dossier, etc }
  "confidence": number // 0..1
}`
}


