import crypto from 'crypto';
import { cookies } from 'next/headers';

export const COOKIE = 'admin_session';
const WEEK = 7 * 24 * 60 * 60 * 1000;

const sha = (s) => crypto.createHash('sha256').update(String(s)).digest();
const secret = () => process.env.SESSION_SECRET || `s:${process.env.ADMIN_PASSWORD || 'unset'}`;
const sign = (v) => crypto.createHmac('sha256', secret()).update(v).digest('base64url');

export function credsConfigured() {
  return Boolean(process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD);
}

export function checkLogin(email, password) {
  const E = process.env.ADMIN_EMAIL;
  const P = process.env.ADMIN_PASSWORD;
  if (!E || !P) return false;
  const a = crypto.timingSafeEqual(sha(String(email || '').trim().toLowerCase()), sha(E.trim().toLowerCase()));
  const b = crypto.timingSafeEqual(sha(password || ''), sha(P));
  return a && b;
}

export function makeToken() {
  const payload = Buffer.from(JSON.stringify({ exp: Date.now() + WEEK })).toString('base64url');
  return `${payload}.${sign(payload)}`;
}

export function verifyToken(token) {
  if (!token || typeof token !== 'string') return false;
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return false;
  const expected = sign(payload);
  if (sig.length !== expected.length) return false;
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return false;
  try {
    return JSON.parse(Buffer.from(payload, 'base64url').toString()).exp > Date.now();
  } catch {
    return false;
  }
}

export function isAdmin() {
  return verifyToken(cookies().get(COOKIE)?.value);
}

export const cookieOptions = {
  httpOnly: true,
  sameSite: 'lax',
  secure: process.env.NODE_ENV === 'production',
  path: '/',
  maxAge: WEEK / 1000,
};
