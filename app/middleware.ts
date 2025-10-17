import { NextRequest, NextResponse } from 'next/server'

// Résout le tenant à partir du sous-domaine: <sub>.domain
export function middleware(req: NextRequest) {
  const host = req.headers.get('host') || ''
  const primaryDomain = process.env.PRIMARY_DOMAIN || 'flowpilot.app'

  let tenantSubdomain = 'app'
  if (host.endsWith(primaryDomain)) {
    const parts = host.replace(`.${primaryDomain}`, '').split('.')
    tenantSubdomain = parts[0] || 'app'
  } else if (host.includes('.local')) {
    tenantSubdomain = host.split('.')[0]
  }

  const requestHeaders = new Headers(req.headers)
  requestHeaders.set('x-tenant', tenantSubdomain)

  return NextResponse.next({ request: { headers: requestHeaders } })
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}


