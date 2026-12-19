// JWT helpers for the "Triage eight JWTs" question: rebuild the eight tokens exactly as the exam does, and judge any token
// against the exam's policy (HS256 only, fixed issuer and audience, exp required, nbf optional, no clock tolerance).
import { JWT_NOW } from './generators.js';

const encoder = new TextEncoder();
const toBase64Url = (bytes) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const part = (value) => toBase64Url(encoder.encode(JSON.stringify(value)));

function fromBase64Url(text) {
  const padded = String(text).replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(String(text).length / 4) * 4, '=');
  const binary = atob(padded);
  return new TextDecoder().decode(Uint8Array.from(binary, (c) => c.charCodeAt(0)));
}

async function hmac(key, data, subtle) {
  const cryptoKey = await subtle.importKey('raw', encoder.encode(key), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return toBase64Url(new Uint8Array(await subtle.sign('HMAC', cryptoKey, encoder.encode(data))));
}

const webCrypto = () => {
  const subtle = globalThis.crypto?.subtle;
  if (!subtle) throw new Error('This browser cannot check tokens (no Web Crypto). Use a current Chrome, Edge, Firefox or Safari.');
  return subtle;
};

/** The eight tokens of one student, in the order the exam page shows them. */
export async function buildTokens(values, subtle = webCrypto()) {
  const { secret, aud, iss, otherAud, otherIss, otherSecret, kinds, subjects, offsets, flip } = values;
  const header = { alg: 'HS256', typ: 'JWT' };
  return Promise.all(kinds.map(async (kind, i) => {
    const payload = { iss, sub: subjects[i], aud, iat: JWT_NOW - 600 - offsets[i], exp: JWT_NOW + 3600 + offsets[i] };
    if (kind === 'expired') payload.exp = JWT_NOW - offsets[i];
    if (kind === 'not_yet_valid') payload.nbf = JWT_NOW + 600 + offsets[i];
    if (kind === 'wrong_audience') payload.aud = otherAud;
    if (kind === 'wrong_issuer') payload.iss = otherIss;
    if (kind === 'missing_exp') delete payload.exp;
    if (kind === 'alg_none') return `${part({ alg: 'none', typ: 'JWT' })}.${part(payload)}.`;
    if (kind === 'bad_signature') {
      if (flip[i]) return `${part(header)}.${part(payload)}.${await hmac(otherSecret, `${part(header)}.${part(payload)}`, subtle)}`;
      const signature = await hmac(secret, `${part(header)}.${part(payload)}`, subtle);
      return `${part(header)}.${part({ ...payload, sub: `${subjects[i]}-admin`, role: 'admin' })}.${signature}`;
    }
    const signed = `${part(header)}.${part(payload)}`;
    return `${signed}.${await hmac(secret, signed, subtle)}`;
  }));
}

/** Names the single problem of a token (or "valid") by really verifying it, like a careful API would. */
export async function classifyToken(token, policy, subtle = webCrypto()) {
  const pieces = String(token).trim().split('.');
  if (pieces.length !== 3) throw new Error('A token has three parts separated by dots.');
  let header;
  let payload;
  try {
    header = JSON.parse(fromBase64Url(pieces[0]));
    payload = JSON.parse(fromBase64Url(pieces[1]));
  } catch {
    throw new Error('This token could not be read. Copy the whole token, with no spaces.');
  }
  if (String(header.alg).toLowerCase() === 'none') return 'alg_none';
  if (header.alg !== 'HS256') return 'bad_signature';
  if (pieces[2] !== await hmac(policy.secret, `${pieces[0]}.${pieces[1]}`, subtle)) return 'bad_signature';
  const now = policy.now ?? JWT_NOW;
  if (payload.exp === undefined) return 'missing_exp';
  if (typeof payload.exp !== 'number' || payload.exp <= now) return 'expired';
  if (payload.nbf !== undefined && payload.nbf > now) return 'not_yet_valid';
  const audience = Array.isArray(payload.aud) ? payload.aud : [payload.aud];
  if (!audience.includes(policy.aud)) return 'wrong_audience';
  if (payload.iss !== policy.iss) return 'wrong_issuer';
  return 'valid';
}

/** Finds every token in pasted text (the page prints them one per block). */
export function findTokens(text) {
  return String(text ?? '').match(/eyJ[A-Za-z0-9_-]*\.[A-Za-z0-9_-]{4,}\.[A-Za-z0-9_-]*/g) || [];
}
