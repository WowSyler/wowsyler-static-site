import { NextResponse } from 'next/server';
import { readMailConfig } from '@/lib/mail-gateway';
import { readTurnstileMode } from '@/lib/turnstile-verify';

export const dynamic = 'force-dynamic';

/** The site itself is healthy without email, so this stays 200; `email` and `turnstile` describe the contact form. */
export function GET() {
  return NextResponse.json(
    {
      status: 'ok',
      email: readMailConfig().problems.length === 0 ? 'enabled' : 'disabled',
      turnstile: readTurnstileMode(),
    },
    { headers: { 'Cache-Control': 'no-store' } },
  );
}
