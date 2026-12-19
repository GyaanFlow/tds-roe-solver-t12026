import { IDS, JWT_REASONS, jwtValues } from './generators.js';
import { bullets, card, details, note, page, para, pre, solvedResult, steps, table } from './ga7-ui.js';

export const id = IDS.jwt;
export const title = 'Q8: Triage eight JWTs';

const HOW = {
  valid: 'Every check passes. Nothing is wrong with it.',
  expired: 'Decode the payload: <code>exp</code> is a Unix time that is not in the future. Compare it with 1797328800 (15 Dec 2026, 10:00 UTC).',
  not_yet_valid: 'Decode the payload: <code>nbf</code> ("not before") is later than 1797328800.',
  wrong_audience: 'Decode the payload: <code>aud</code> is a different API name from the one in the policy.',
  wrong_issuer: 'Decode the payload: <code>iss</code> is a different login address from the one in the policy.',
  bad_signature: 'Header says HS256, but the last part does not match: the token was changed or signed with another key.',
  alg_none: 'Decode the header (first part): <code>"alg":"none"</code>. The token has no signature at all and must always be refused.',
  missing_exp: 'The payload has no <code>exp</code> at all. The policy says <code>exp</code> is required.',
};

const VERIFY_SCRIPT = (secret, aud, iss) => `// Paste in the Console of any page. Paste the 8 tokens between the backticks (one per line), then press Enter.
const policy = { secret: '${secret}', aud: '${aud}', iss: '${iss}', now: 1797328800 };
const tokens = \`
PASTE-TOKENS-HERE
\`.trim().split(/\\s+/);
const b64 = (s) => atob(s.replace(/-/g, '+').replace(/_/g, '/'));
const sign = async (data) => {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(policy.secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const mac = new Uint8Array(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(data)));
  return btoa(String.fromCharCode(...mac)).replace(/\\+/g, '-').replace(/\\//g, '_').replace(/=+$/, '');
};
for (const [i, t] of tokens.entries()) {
  const [h, p, s] = t.split('.');
  const head = JSON.parse(b64(h)), body = JSON.parse(b64(p));
  let why = 'valid';
  if (String(head.alg).toLowerCase() === 'none') why = 'alg_none';
  else if (head.alg !== 'HS256' || s !== await sign(h + '.' + p)) why = 'bad_signature';
  else if (body.exp === undefined) why = 'missing_exp';
  else if (body.exp <= policy.now) why = 'expired';
  else if (body.nbf !== undefined && body.nbf > policy.now) why = 'not_yet_valid';
  else if (![].concat(body.aud).includes(policy.aud)) why = 'wrong_audience';
  else if (body.iss !== policy.iss) why = 'wrong_issuer';
  console.log(i + 1, why);
}`;

export async function solve(email) {
  const values = jwtValues(email);
  const answer = values.kinds.join(' ');

  const sections = [
    card('Your eight reasons, token by token', [
      para('Tokens are numbered in the order they appear on the exam page (first to last). Paste the eight words in this order, separated by spaces:'),
      pre(answer),
      table(['Token', 'Reason', 'How you can see it'], values.kinds.map((kind, i) => [String(i + 1), `<code>${kind}</code>`, HOW[kind]])),
    ].join(''), 'accent'),
    card('The idea in plain words', [
      para('A JWT is three pieces joined by dots: <strong>header.payload.signature</strong>. Anyone can read the first two (they are just base64 text), but only someone with the secret key can make a signature that matches. A safe API checks, <strong>in this order</strong>:'),
      steps([
        'Is the algorithm HS256? If it says <code>none</code> (no signature), refuse &rarr; <code>alg_none</code>.',
        'Does the signature match when re-calculated with the key? If not, refuse &rarr; <code>bad_signature</code>.',
        'Is there an <code>exp</code> time? If missing &rarr; <code>missing_exp</code>. If it has passed &rarr; <code>expired</code>.',
        'Is <code>nbf</code> in the future? &rarr; <code>not_yet_valid</code>.',
        'Is <code>aud</code> the exact API name? If not &rarr; <code>wrong_audience</code>. Is <code>iss</code> the exact login address? If not &rarr; <code>wrong_issuer</code>.',
        'If every check passes &rarr; <code>valid</code>.',
      ]),
      table(['Reason word', 'Meaning'], Object.entries(JWT_REASONS).map(([word, meaning]) => [`<code>${word}</code>`, meaning])),
    ].join('')),
    details('Check my work: let the browser verify the tokens for you', [
      para('Optional. This script does what a careful API does and prints one reason per token. The key and the policy are yours, copied from the exam page. Replace <code>PASTE-TOKENS-HERE</code> with the eight tokens.'),
      pre(VERIFY_SCRIPT(values.secret, values.aud, values.iss)),
      note('The key below the policy on the exam page is only for this exercise. Never put real secrets in a script like this.'),
    ].join('')),
    card('Common mistakes', bullets([
      'Using a different order. The first word is for the <strong>first</strong> token on the page.',
      'Typing spaces inside a word. The words use underscores: <code>not_yet_valid</code>, not "not yet valid".',
      'Hunting for two problems in one token: each token on this page has just one, so name the first one the checklist above finds.',
    ])),
  ];
  const guide = page({ title, chips: [{ text: 'Computed for you', tone: 'ok' }, { text: '1 mark' }], sections });
  return solvedResult({ answer, variant: 'Eight reasons in page order', title, guide, debug: { kinds: values.kinds } });
}
