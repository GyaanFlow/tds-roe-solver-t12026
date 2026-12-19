import { IDS, mcpValues } from './generators.js';
import { canonicalJson, fingerprint } from './mcp.js';
import { bullets, card, details, note, page, para, pre, solvedResult, steps, table } from './ga7-ui.js';

export const id = IDS.mcp;
export const title = 'Q11: Audit an MCP tool fingerprint';

const FINGERPRINT_SCRIPT = `// Paste in the Console of any page. Replace the {...} with ONE tool copied from the exam page, then press Enter.
const tool = { /* paste the tool object here */ };
const sortKeys = (v) => Array.isArray(v) ? v.map(sortKeys)
  : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, sortKeys(v[k])])) : v;
const bytes = new TextEncoder().encode(JSON.stringify(sortKeys(tool)));
const digest = await crypto.subtle.digest('SHA-256', bytes);
console.log([...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join(''));`;

export async function solve(email) {
  const values = mcpValues(email);
  const hash = await fingerprint(values.changed);
  const answer = `${values.changedName} ${values.field} ${hash}`;

  const sections = [
    card('What to paste', [
      para('Three things, in this order, separated by spaces: the tool that changed, the new required parameter, and the tool\'s current SHA-256 fingerprint.'),
      pre(answer),
      table(['Part', 'Value'], [
        ['Changed tool', `<code>${values.changedName}</code>`],
        ['New required parameter', `<code>${values.field}</code>`],
        ['Current fingerprint', `<code>${hash}</code>`],
      ]),
    ].join(''), 'accent'),
    card('How to find it yourself', steps([
      'Open "Show the current <code>tools/list</code> result" on the exam page. Compare each tool with its description in the table of approved fingerprints.',
      `The quick clue: four tools only need <code>record_id</code>. One tool also lists an extra name under <code>"required"</code>. That is the tool whose description of inputs changed: <code>${values.changedName}</code> now also requires <code>${values.field}</code>.`,
      'To be sure, calculate the fingerprint of every tool and compare it with the approved list. The one that is different is the changed tool. Use the script below.',
    ])),
    details('Calculate a fingerprint (script)', [
      para('The rules from the question: sort the keys of every object alphabetically (arrays keep their order), write it as compact JSON with no spaces outside text, then take SHA-256 of the UTF-8 bytes and print 64 hexadecimal characters.'),
      pre(FINGERPRINT_SCRIPT),
      note('Copy only one tool at a time (from <code>{</code> after its position in the list to its matching <code>}</code>).'),
      para('For your changed tool the compact sorted text that gets hashed is:'),
      pre(canonicalJson(values.changed)),
    ].join('')),
    card('Common mistakes', bullets([
      'Hashing the whole <code>tools/list</code> result instead of one tool.',
      'Leaving spaces or a new line in the JSON, or not sorting keys inside nested objects.',
      'Using the old approved fingerprint instead of the <strong>current</strong> one.',
      'Wrong order of the three parts: tool name, parameter, fingerprint.',
    ])),
  ];
  const guide = page({ title, chips: [{ text: 'Computed for you', tone: 'ok' }, { text: '1 mark' }], sections });
  return solvedResult({ answer, variant: 'Changed tool, new parameter, SHA-256 fingerprint', title, guide, debug: { changedName: values.changedName, field: values.field, fingerprint: hash } });
}
