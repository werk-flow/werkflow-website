import { NextResponse, type NextRequest } from 'next/server'

/** The public domains show only the holding pages; the design studies stay on the Vercel URLs. */
const publicHosts = new Set(['werk-flow.app', 'www.werk-flow.app'])

export function proxy(request: NextRequest) {
  const host = request.headers.get('host')?.split(':')[0].toLowerCase()
  if (host && publicHosts.has(host)) {
    return NextResponse.rewrite(new URL('/_nicht-gefunden', request.url))
  }
  return NextResponse.next()
}

export const config = {
  matcher: ['/entwuerfe/:path*', '/astra/:path*', '/opus/:path*', '/fable/:path*'],
}
