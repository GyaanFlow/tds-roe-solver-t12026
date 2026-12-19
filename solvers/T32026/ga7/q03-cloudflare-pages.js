import { IDS, pagesValues } from './generators.js';
import { pagesHtml } from './deploy-files.js';
import { bullets, card, details, guideResult, link, page, para, pre, steps, table } from './ga7-ui.js';

export const id = IDS.pages;
export const title = 'Q3: Publish a page on Cloudflare Pages';

export async function solve(email) {
  const { word, code } = pagesValues(email);
  const project = `${word}-site`;
  const html = pagesHtml({ code });

  const sections = [
    card('Your personal values', table(['Item', 'Value'], [
      ['Word (must be inside your URL)', `<code>${word}</code>`],
      ['Code (goes in one meta tag)', `<code>${code}</code>`],
      ['Project name to use', `<code>${project}</code>`],
    ]), 'accent'),
    card('Step 1: make the page file', [
      para('Make a new folder called <code>site</code>. Inside it make a text file named exactly <code>index.html</code> and paste this inside. The line with <code>tds-code</code> is the one the grader looks for. It must appear once, and it must not be inside a comment.'),
      pre(html),
    ].join('')),
    card('Step 2 (easiest): upload it in the dashboard', steps([
      `Sign in at ${link('https://dash.cloudflare.com', 'dash.cloudflare.com')} (free account). Open <strong>Workers &amp; Pages</strong> &rarr; <strong>Create</strong> &rarr; the <strong>Pages</strong> tab &rarr; <strong>Upload assets</strong> (sometimes called "Direct Upload").`,
      `Project name: type exactly <code>${project}</code>. Press <strong>Create project</strong>.`,
      'Drag the <code>site</code> folder (or just <code>index.html</code>) into the box and press <strong>Deploy site</strong>.',
      `Cloudflare shows your address, usually <code>https://${project}.pages.dev</code>. If that name was already taken Cloudflare adds letters, for example <code>${project}-ab1.pages.dev</code>; that is still fine because it still contains <code>${word}</code>.`,
    ])),
    card('Step 3: check it, then submit', [
      steps([
        `Open your address in a browser. You should see "Hello from Cloudflare Pages".`,
        `Right-click the page &rarr; <strong>View page source</strong> and look for <code>&lt;meta name="tds-code" content="${code}"&gt;</code>.`,
        'Paste the address into the exam box, press <strong>Check</strong>, then <strong>Save</strong>.',
      ]),
    ].join('')),
    details('Prefer the terminal? One command does it', [
      para('You need Node.js. In the folder that contains <code>site</code> run:'),
      pre(`npx wrangler login\nnpx wrangler pages deploy ./site --project-name ${project}`),
      para('If it asks for a production branch, type <code>main</code>. The address is printed at the end.'),
      para('A <code>workers.dev</code> address from Workers Static Assets is also accepted by the exam.'),
    ].join('')),
    card('If something goes wrong', bullets([
      '<strong>No code found:</strong> the meta tag is missing or inside <code>&lt;!-- --&gt;</code>. Use the file exactly as shown.',
      '<strong>Two codes found:</strong> remove any second <code>TDSP-</code> text from the page.',
      '<strong>Redirect:</strong> the main address (<code>/</code>) must open the page directly. Do not add a redirect file.',
      'A new deploy can take about a minute to appear. Refresh before pressing Check.',
      'Do not put your email or roll number on the page.',
    ])),
  ];
  const guide = page({ title, chips: [{ text: word, tone: 'ok' }, { text: '1 mark' }], sections });
  return guideResult({
    answer: `Publish a Pages project named ${project}, then paste its address: https://${project}.pages.dev`,
    variant: 'Student deploy: personalised index.html',
    guide,
    debug: { word, code, project },
  });
}
