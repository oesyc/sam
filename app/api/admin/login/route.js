import { NextResponse } from 'next/server';
import { checkLogin, makeToken, credsConfigured, COOKIE, cookieOptions } from '@/lib/auth';

export const runtime = 'nodejs';

export async function POST(req) {
  if (!credsConfigured()) {
    return NextResponse.json(
      { error: 'ADMIN_EMAIL and ADMIN_PASSWORD are not set. Add them to .env.local (or Vercel Environment Variables).' },
      { status: 500 }
    );
  }
  const { email, password } = await req.json().catch(() => ({}));
  if (!checkLogin(email, password)) {
    await new Promise((r) => setTimeout(r, 700));
    return NextResponse.json({ error: 'Wrong email or password' }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, makeToken(), cookieOptions);
  return res;
}
