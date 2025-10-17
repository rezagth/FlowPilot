import type { RequestInit } from 'node-fetch'

const GRAPH_BASE = 'https://graph.microsoft.com/v1.0'

export async function listDriveRootFiles(accessToken: string) {
  return graphFetch('/me/drive/root/children', accessToken)
}

export async function sendMail(accessToken: string, to: string, subject: string, html: string) {
  const body = {
    message: {
      subject,
      body: { contentType: 'HTML', content: html },
      toRecipients: [{ emailAddress: { address: to } }],
    },
    saveToSentItems: true,
  }
  return graphFetch('/me/sendMail', accessToken, {
    method: 'POST',
    body: JSON.stringify(body),
    headers: { 'content-type': 'application/json' },
  })
}

async function graphFetch(path: string, accessToken: string, init?: RequestInit) {
  const r = await fetch(`${GRAPH_BASE}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      ...(init?.headers || {}),
    },
  })
  if (!r.ok) throw new Error(`Graph error ${r.status}: ${await r.text()}`)
  return r.json()
}


