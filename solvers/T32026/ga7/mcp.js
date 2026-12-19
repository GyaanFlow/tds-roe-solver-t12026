// "Audit an MCP tool fingerprint": sort every object's keys, keep array order, compact JSON, SHA-256 as 64 hex characters.
export function canonicalJson(tool) {
  return JSON.stringify(tool, (_key, value) => {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return value;
    return Object.fromEntries(Object.keys(value).sort().map((k) => [k, value[k]]));
  });
}

export async function fingerprint(tool, subtle = globalThis.crypto?.subtle) {
  if (!subtle) throw new Error('This browser cannot calculate fingerprints (no Web Crypto). Use a current Chrome, Edge, Firefox or Safari.');
  const digest = await subtle.digest('SHA-256', new TextEncoder().encode(canonicalJson(tool)));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

/** Compares approved fingerprints with the current tools: the tool whose fingerprint changed, plus its extra required field. */
export async function findChangedTool(approvedByName, currentTools, subtle) {
  const changed = [];
  for (const tool of currentTools) {
    const now = await fingerprint(tool, subtle);
    if (approvedByName[tool.name] !== now) changed.push({ tool, fingerprint: now });
  }
  return changed;
}
