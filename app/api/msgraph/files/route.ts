import { NextRequest, NextResponse } from 'next/server'
import { listDriveRootFiles } from '@/lib/msgraph'

export async function GET(req: NextRequest) {
  const auth = req.headers.get('authorization') || ''
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : ''
  if (!token) return NextResponse.json({ error: 'Bearer token requis' }, { status: 401 })
  try {
    const data = await listDriveRootFiles(token)
    return NextResponse.json(data)
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 502 })
  }
}


