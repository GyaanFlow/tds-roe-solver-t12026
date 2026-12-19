import { DIAMOND_URL, IDS, diamondMean, diamondValues } from './generators.js';
import { bullets, card, code, guideResult, link, note, page, para, pre, solvedResult, steps } from './ga7-ui.js';

export const id = IDS.diamond;
export const title = 'Q1: Average diamond price';

const CONSOLE_SCRIPT = (cut, color) => `// Paste in the Console tab of any page, press Enter. It prints the mean price (rounded down).
const text = await (await fetch('${DIAMOND_URL}')).text();
const [head, ...rows] = text.trim().split(/\\r?\\n/);
const names = head.replace(/"/g, '').split(',');
const [c, k, p] = ['cut', 'color', 'price'].map((name) => names.indexOf(name));
let total = 0, count = 0;
for (const row of rows) {
  const cells = row.replace(/"/g, '').split(',');
  if (cells[c] === '${cut}' && cells[k] === '${color}') { total += Number(cells[p]); count += 1; }
}
console.log(count + ' diamonds, mean price (rounded down) =', Math.floor(total / count));`;

function unlockSection() {
  return card('Step 2: unlock the Check button (the page locks it on purpose)', [
    para('The exam page keeps <strong>Check</strong> locked every time it loads. The lock is a variable inside the page\'s own code, so the only way to flip it is the browser\'s <strong>debugger</strong>. This is the learning part of the question. Do it once per page load.'),
    note('Right-click and the usual DevTools keyboard shortcuts (F12, Ctrl+Shift+I) are blocked on the exam page. Use the browser menu instead: it still works.'),
    steps([
      'On the exam page, open the browser menu (the three dots at the top right of Chrome or Edge) &rarr; <strong>More tools</strong> &rarr; <strong>Developer tools</strong>.',
      'Click the <strong>Sources</strong> tab. In the left column open the page\'s file list and find <code>exam-tds-2026-09-ga7.js</code> (it can be under the exam site name, or press <kbd>Ctrl</kbd>+<kbd>P</kbd> inside DevTools and type <code>ga7</code>).',
      'Click the <code>{ }</code> button at the bottom-left of the code panel ("Pretty-print"). The one long line becomes readable code.',
      'Press <kbd>Ctrl</kbd>+<kbd>F</kbd> inside the code panel and search for <code>checking is still locked</code>. A few lines above that message you will see something like <code>if (c)</code>. The letter (here <code>c</code>) is the lock variable; it may be a different letter, so use the one you see.',
      'Right-click the <strong>line number</strong> of the line <code>if (c)</code> (DevTools itself allows right-click) &rarr; <strong>Add conditional breakpoint</strong>.',
      'In the box type <code>(c = false, false)</code> (use your own letter) and press Enter. This sets the lock to false and then says "do not pause".',
      'Go back to the exam, type the number from Step 1 in the box and press <strong>Check</strong>. It should now say it is correct. Then press <strong>Save</strong>.',
    ]),
    para('If Check still says it is locked, you used the wrong letter or pressed Check before adding the breakpoint. Reload the page, then do Steps 2 to 7 again.'),
    para('Curious how the grader works? The hint on the page points at the Chrome DevTools Protocol (CDP): it is the same debugger, driven by a program instead of by hand.'),
  ].join(''));
}

function guideHtml({ cut, color, mean, error }) {
  const sections = [
    card(`Step 1: the number to type (cut = ${cut}, colour = ${color})`, mean === undefined
      ? [
        note(`The portal could not download the dataset just now (${error}). Use the 30-second script below instead.`),
        para(`Open any website, open the Console (browser menu &rarr; More tools &rarr; Developer tools &rarr; Console), paste this and press Enter. The last line printed is your number.`),
        pre(CONSOLE_SCRIPT(cut, color)),
      ].join('')
      : [
        para(`Your page asks for the mean <code>price</code> of diamonds with <code>cut</code> = <strong>${cut}</strong> and <code>color</code> = <strong>${color}</strong>, rounded down. The portal downloaded the dataset (${link(DIAMOND_URL, 'diamonds.csv')}) and worked it out for you:`),
        `<p><strong>${mean}</strong></p>`,
        para('Want to see it with your own eyes? Paste this in the Console of any page and press Enter. It prints the same number:'),
        pre(CONSOLE_SCRIPT(cut, color)),
      ].join(''), 'accent'),
    unlockSection(),
    card('Why "round down"?', bullets([
      'The mean is a decimal number such as 3 982.4. "Round down" means keep only the whole part: 3 982.',
      'Do not round to the nearest number: 3 982.9 must still become 3 982.',
      'The page compares your number with the exact whole number it computes itself, so a difference of 1 is wrong.',
    ])),
  ];
  return page({ title, chips: [{ text: `${cut} / ${color}`, tone: 'ok' }, { text: '1 mark' }], sections });
}

export async function solve(email) {
  const { cut, color } = diamondValues(email);
  let mean;
  let error = '';
  try {
    const response = await fetch(DIAMOND_URL, { signal: AbortSignal.timeout?.(20000) });
    if (!response.ok) throw new Error(`the download failed (HTTP ${response.status})`);
    mean = diamondMean(await response.text(), cut, color);
  } catch (caught) {
    error = caught instanceof Error ? caught.message : String(caught);
  }
  const guide = guideHtml({ cut, color, mean, error });
  if (mean === undefined) {
    return guideResult({ answer: `Run the script in the guide to get the mean price for cut ${cut} and colour ${color}.`, variant: 'Dataset download needed', guide, debug: { cut, color, warnings: [error] } });
  }
  return solvedResult({ answer: String(mean), variant: `Mean price, cut ${cut}, colour ${color}`, title, guide, debug: { cut, color, source: DIAMOND_URL } });
}
