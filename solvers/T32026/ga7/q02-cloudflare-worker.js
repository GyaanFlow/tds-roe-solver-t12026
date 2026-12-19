import { IDS, OPERATIONS, operate, workerValues } from './generators.js';
import { workerJs, workerName, workerToml } from './deploy-files.js';
import { bullets, card, details, guideResult, link, note, page, para, pre, steps, table } from './ga7-ui.js';

export const id = IDS.worker;
export const title = 'Q2: Deploy an API on Cloudflare Workers';

export async function solve(email) {
  const { word, code, op } = workerValues(email);
  const name = workerName(word);
  const sample = [4, 9, 15, 2];
  const expected = JSON.stringify({ code, [op]: operate(op, sample) });
  const js = workerJs({ code, op });
  const toml = workerToml(word);

  const sections = [
    card('Your personal values', table(['Item', 'Value'], [
      ['Word (must be inside your URL)', `<code>${word}</code>`],
      ['Code (goes in the JSON)', `<code>${code}</code>`],
      ['Operation', `<code>${op}</code>: ${OPERATIONS[op].text}, rounded down`],
    ]) + para(`Test: <code>/?nums=4,9,15,2</code> must show exactly <code>${expected}</code>`), 'accent'),
    card('Step 1: get a free Cloudflare account', steps([
      `Go to ${link('https://dash.cloudflare.com/sign-up', 'dash.cloudflare.com/sign-up')} and sign up (free plan is enough). Confirm the email Cloudflare sends you.`,
      'No credit card is needed for Workers.',
    ])),
    card('Step 2 (easiest): create the Worker in the dashboard', [
      steps([
        'In the Cloudflare dashboard open <strong>Workers &amp; Pages</strong> &rarr; <strong>Create</strong> &rarr; <strong>Create Worker</strong> (or "Start with Hello World").',
        `For the <strong>name</strong> type exactly <code>${name}</code> (it contains your word, so the web address will too). Press <strong>Deploy</strong>.`,
        'Press <strong>Edit code</strong>. Select everything in the editor, delete it, and paste the code below.',
        'Press <strong>Deploy</strong> again (top right).',
      ]),
      pre(js),
    ].join('')),
    card('Step 3: try it', [
      para('The page shows your address, like <code>https://' + name + '.YOURNAME.workers.dev</code>. Open it in the browser. You should see <code>{"code":"' + code + '"}</code>. Now add the numbers:'),
      pre(`https://${name}.YOURNAME.workers.dev/?nums=4,9,15,2`),
      para(`The page must show <code>${expected}</code>. If it does, paste the address (only <code>https://${name}.YOURNAME.workers.dev</code>) into the exam box, press <strong>Check</strong>, then <strong>Save</strong>.`),
    ].join('')),
    details('Prefer the terminal? Deploy with Wrangler instead', [
      para('You need Node.js installed. Make an empty folder, open a terminal inside it, and create these two files.'),
      para('<strong>wrangler.toml</strong>'), pre(toml),
      para('<strong>worker.js</strong> is the same code as above. Then run:'),
      pre('npx wrangler login\nnpx wrangler deploy'),
      para('Wrangler prints the address at the end. Use <code>npx wrangler tail</code> to watch live logs if something is wrong.'),
    ].join('')),
    card('If something goes wrong', bullets([
      '<strong>The address does not contain my word:</strong> the Worker name is the first part of the address. Rename it to <code>' + name + '</code> (Settings &rarr; Rename) or deploy a new Worker with that name.',
      '<strong>Check says CORS:</strong> the code already sends <code>Access-Control-Allow-Origin: *</code>. Make sure you pasted all of it.',
      '<strong>Check says redirect:</strong> submit the plain <code>https://&hellip;workers.dev</code> address, not a link that jumps somewhere else.',
      '<strong>"Not a whole number":</strong> the code rounds down with <code>Math.floor</code>. The value must look like <code>7</code>, never <code>7.5</code> or <code>"7"</code>.',
      'Your code identifies you: do not put your email or roll number anywhere in the Worker.',
    ])),
  ];
  const guide = page({ title, chips: [{ text: word, tone: 'ok' }, { text: op }, { text: '1 mark' }], sections });
  return guideResult({
    answer: `Deploy the Worker named ${name}, then paste its address: https://${name}.<your-subdomain>.workers.dev`,
    variant: 'Student deploy: personalised Worker code',
    guide,
    debug: { word, code, op, expectedForSample: expected },
  });
}
