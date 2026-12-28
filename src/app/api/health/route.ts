import { NextResponse } from 'next/server';
import { readMailConfig } from '@/lib/mail-gateway';

export const dynamic = 'force-dynamic';

/** The site itself is healthy without email, so this stays 200; `email` says whether the contact form can deliver. */
export function GET() {
  return NextResponse.json(
    { status: 'ok', email: readMailConfig().problems.length === 0 ? 'enabled' : 'disabled' },
    { headers: { 'Cache-Control': 'no-store' } },
  );
}
