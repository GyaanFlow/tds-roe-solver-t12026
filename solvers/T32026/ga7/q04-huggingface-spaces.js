import { IDS, OPERATIONS, hfValues, operate } from './generators.js';
import { hfAppPy, hfStaticHtml } from './deploy-files.js';
import { bullets, card, details, guideResult, link, note, page, para, pre, steps, table } from './ga7-ui.js';

export const id = IDS.hf;
export const title = 'Q4: Two Spaces on Hugging Face';

export async function solve(email) {
  const { word, code, op } = hfValues(email);
  const staticName = `${word}-site`;
  const appName = `${word}-app`;
  const expected = JSON.stringify({ code, [op]: operate(op, [4, 9, 15, 2]) });

  const sections = [
    card('Your personal values', table(['Item', 'Value'], [
      ['Word (must be inside both Space names)', `<code>${word}</code>`],
      ['Code', `<code>${code}</code>`],
      ['Operation', `<code>${op}</code>: ${OPERATIONS[op].text}, rounded down`],
      ['Static Space name', `<code>${staticName}</code>`],
      ['Gradio Space name', `<code>${appName}</code>`],
    ]) + para(`For the text <code>4,9,15,2</code> the Gradio Space must return <code>${expected}</code>`), 'accent'),
    card('Step 1: free Hugging Face account', steps([
      `Sign up at ${link('https://huggingface.co/join', 'huggingface.co/join')} and confirm your email.`,
      'Remember your username. Both Spaces will live at <code>https://huggingface.co/spaces/YOURUSERNAME/&hellip;</code>.',
    ])),
    card('Step 2: the static Space (a plain web page)', [
      steps([
        `Open ${link('https://huggingface.co/new-space', 'huggingface.co/new-space')}.`,
        `Space name: <code>${staticName}</code>. SDK: choose <strong>Static</strong>. Visibility: <strong>Public</strong>. Press <strong>Create Space</strong>.`,
        'Open the <strong>Files</strong> tab, click <code>index.html</code>, press <strong>Edit</strong>, delete everything and paste the code below. Press <strong>Commit changes</strong>.',
      ]),
      pre(hfStaticHtml({ code })),
    ].join('')),
    card('Step 3: the Gradio Space (a small Python app with an API)', [
      steps([
        `Open ${link('https://huggingface.co/new-space', 'huggingface.co/new-space')} again.`,
        `Space name: <code>${appName}</code>. SDK: <strong>Gradio</strong>, template <strong>Blank</strong>, hardware <strong>CPU basic (free)</strong>, visibility <strong>Public</strong>. Press <strong>Create Space</strong>.`,
        'In the <strong>Files</strong> tab click <strong>Add file</strong> &rarr; <strong>Create a new file</strong>, name it <code>app.py</code>, paste the code below and press <strong>Commit new file</strong>.',
        'Wait about a minute until the top of the Space says <strong>Running</strong>.',
      ]),
      pre(hfAppPy({ code, op })),
      note('The function is called <code>calc</code> and the line at the bottom has <code>api_name="calc"</code>. The grader calls exactly that name, so do not rename it.'),
    ].join('')),
    card('Step 4: test, wake, submit', steps([
      `On the Gradio Space page type <code>4,9,15,2</code> in the box and press Submit. The output must be <code>${expected}</code>.`,
      'Free Gradio Spaces fall asleep when nobody visits. <strong>Just before pressing Check and again before Save</strong>, open your Gradio Space page and wait until it says Running.',
      `In the exam box paste the two page links, one per line:`,
    ]) + pre(`https://huggingface.co/spaces/YOURUSERNAME/${staticName}\nhttps://huggingface.co/spaces/YOURUSERNAME/${appName}`) + para('Then press <strong>Check</strong>, and <strong>Save</strong> when both pass.')),
    details('Prefer the terminal? Use the hf command line', [
      pre(`pip install -U huggingface_hub\nhf auth login\nhf repos create ${staticName} --type space --sdk static\nhf upload YOURUSERNAME/${staticName} index.html --repo-type space\nhf repos create ${appName} --type space --sdk gradio\nhf upload YOURUSERNAME/${appName} app.py --repo-type space`),
      para('Put the two files from the steps above next to where you run the commands.'),
    ].join('')),
    card('If something goes wrong', bullets([
      '<strong>Check says the Gradio Space is asleep:</strong> open its page, wait for Running, Check again.',
      '<strong>Build error:</strong> open the <strong>Logs</strong> tab of the Space. The most common cause is a copy-paste that dropped a line: paste again.',
      '<strong>One Space passes and one fails:</strong> Check tells you which. You need both for the mark.',
      'Never publish your email or roll number in either Space.',
    ])),
  ];
  const guide = page({ title, chips: [{ text: word, tone: 'ok' }, { text: op }, { text: '1 mark' }], sections });
  return guideResult({
    answer: `Create the Spaces ${staticName} and ${appName}, then paste their two page links, one per line.`,
    variant: 'Student deploy: personalised Spaces files',
    guide,
    debug: { word, code, op, staticName, appName, expectedForSample: expected },
  });
}
