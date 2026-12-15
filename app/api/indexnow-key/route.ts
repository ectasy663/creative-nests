import { NextResponse } from 'next/server'

// Serves IndexNow key verification at /<INDEXNOW_KEY>.txt via next.config.mjs rewrite.
export function GET(request: Request) {
  const configuredKey = (process.env.INDEXNOW_KEY || '').trim()
  if (!configuredKey) {
    return new NextResponse('IndexNow key not configured.', { status: 404 })
  }

  const { searchParams } = new URL(request.url)
  const requestedKey = (searchParams.get('key') || '').trim()

  if (requestedKey && requestedKey !== configuredKey) {
    return new NextResponse('Not found', { status: 404 })
  }

  return new NextResponse(configuredKey, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
