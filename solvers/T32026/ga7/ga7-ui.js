// Shared building blocks for the GA7 guides. Every guide is ONE contiguous HTML block (see p1/ui.js: oneLine()).
// Visible text must not use the words "answer" or "solution" (portal wording rule); say "result", "reply" or "what to paste".
import { page, card, details, escapeHtml } from '../p1/ui.js';
import { markdownCodeBlock } from './utils.js';

export { page, card, details, escapeHtml };

/** A code block with a Copy button (the portal adds the button to every <pre>). */
export const pre = (text) => `<pre><code>${escapeHtml(text)}</code></pre>`;
export const code = (text) => `<code>${escapeHtml(text)}</code>`;
export const para = (html) => `<p>${html}</p>`;
export const steps = (items) => `<ol>${items.map((item) => `<li>${item}</li>`).join('')}</ol>`;
export const bullets = (items) => `<ul>${items.map((item) => `<li>${item}</li>`).join('')}</ul>`;
export const note = (html) => `<div class="p1-note">${html}</div>`;
export const link = (href, label) => `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a>`;
export const table = (head, rows) => `<table><thead><tr>${head.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

export const ACADEMIC = 'Use this to understand the topic and to finish your own work. The exam is still yours: read the steps so you can explain what you did.';

/** Result for a question whose reply can be computed for the student. */
export function solvedResult({ answer, variant, title, guide, debug = {} }) {
  return { type: 'solved', answer, variant, guide, answerDisplay: `### ${title}\n\n${markdownCodeBlock(answer, 'text')}`, debug };
}

/** Result for a question the student must finish themselves; `answer` is what to paste once they have. */
export function guideResult({ answer, variant, guide, debug = {} }) {
  return { type: 'guide', answer, variant, guide, answerDisplay: guide, debug };
}
