// The fixed Q7 notes API as a Cloudflare Worker, built for one student. It mirrors the hub's generator
// (tds-roe-solver-api T32026/GA7/solvers.py q7_notes) so both routes give the same behaviour.
export const PREVIEW_URL = 'https://example.com/';
export const HUB_ORIGIN = 'https://tds-roe-solver-api-t12026.onrender.com';

/**
 * Accepts the hub's Q7 reply only when it is for this student and the Worker keeps every rule: same word and tokens, the
 * fixed preview URL with redirects off, Bearer parsing. Anything else is ignored and the built-in copy is used.
 */
export function trustHubWorker(info, { word, users }) {
  try {
    if (!info || info.id !== 'q-fix-idor-api-server' || info.word !== word || info.worker_name !== `${word}-notes`) return false;
    const js = info.worker_js;
    if (typeof js !== 'string' || js.length < 400 || js.length > 20000) return false;
    const config = JSON.parse(info.wrangler_jsonc);
    return config.name === `${word}-notes` && config.main === 'worker.js'
      && users.every((u) => js.includes(`"${u.token}"`) && u.notes.every((n) => js.includes(`"${n.id}"`)))
      && js.includes('redirect: "error"') && js.includes(`APPROVED_PREVIEW = ${JSON.stringify(PREVIEW_URL)}`) && js.includes('Bearer')
      && !/\beval\b|new Function|XMLHttpRequest|importScripts/.test(js) && js.includes('await fetch(APPROVED_PREVIEW,') && (js.match(/\bfetch\(/g) || []).length === 2;
  } catch {
    return false;
  }
}

export function notesWorkerJs({ users, notes }) {
  const userMap = Object.fromEntries(users.map((u) => [u.token, u.name]));
  const noteMap = Object.fromEntries(notes.map((n) => [String(n.id), { owner: n.owner, text: n.text }]));
  return `// Fixed notes API. Authentication, ownership and the SSRF guard all fail closed.
const USERS = new Map(Object.entries(${JSON.stringify(userMap, null, 2)}));
const NOTES = new Map(Object.entries(${JSON.stringify(noteMap, null, 2)}));
const APPROVED_PREVIEW = ${JSON.stringify(PREVIEW_URL)};

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

// Only "Bearer <token>" with a known token authenticates; everything else is the same 401.
function authenticate(request) {
  const header = request.headers.get("Authorization");
  if (!header) return null;
  const match = /^Bearer ([^\\s]+)$/.exec(header.trim());
  if (!match) return null;
  return USERS.has(match[1]) ? USERS.get(match[1]) : null;
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const user = authenticate(request);
    if (!user) return json({ error: "unauthorised" }, 401);

    const match = /^\\/notes\\/([^/]+)$/.exec(url.pathname);
    if (match) {
      const id = match[1];
      if (!/^[0-9]{1,9}$/.test(id)) return json({ error: "bad id" }, 400);
      const note = NOTES.get(id);
      // Missing note and someone else's note look identical, so ids are not leaked.
      if (!note || note.owner !== user) return json({ error: "not found" }, 404);
      return json({ id: Number(id), owner: note.owner, text: note.text });
    }

    if (url.pathname === "/preview") {
      const targets = url.searchParams.getAll("url"); // a repeated url= is ambiguous, so it is refused
      if (targets.length !== 1 || targets[0] !== APPROVED_PREVIEW) return json({ error: "url not allowed" }, 400); // before any fetch
      try {
        const res = await fetch(APPROVED_PREVIEW, { redirect: "error" });
        return json({ status: res.status });
      } catch (e) {
        return json({ error: "preview failed" }, 502);
      }
    }
    return json({ error: "not found" }, 404);
  },
};
`;
}

export const notesWranglerJson = (word) => `{ "name": "${word}-notes", "main": "worker.js", "compatibility_date": "2026-12-01" }`;
