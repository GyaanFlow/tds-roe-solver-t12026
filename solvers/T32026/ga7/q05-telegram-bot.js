import { IDS, telegramValues } from './generators.js';
import { bullets, card, guideResult, link, note, page, para, pre, steps, table } from './ga7-ui.js';

export const id = IDS.telegram;
export const title = 'Q5: Create a Telegram bot';

export function validBotUsername(name, tag) {
  return typeof name === 'string' && /^[A-Za-z][A-Za-z0-9_]{4,31}$/.test(name) && /bot$/i.test(name) && name.includes(tag);
}

export async function solve(email) {
  const { tag, example } = telegramValues(email);
  if (!validBotUsername(example, tag)) throw new Error('Could not build a valid bot username.');
  const url = `https://t.me/${example}`;

  const sections = [
    card('Your personal values', table(['Item', 'Value'], [
      ['Tag (must be inside the username)', `<code>${tag}</code>`],
      ['Username to ask for', `<code>${example}</code>`],
      ['Link to submit', `<code>${url}</code>`],
    ]), 'accent'),
    card('Step 1: install Telegram and sign in', steps([
      'Install Telegram on your phone or computer, or use ' + link('https://web.telegram.org', 'web.telegram.org') + '. You need a Telegram account (a phone number is required by Telegram itself).',
    ])),
    card('Step 2: ask BotFather for a new bot', [
      steps([
        'In Telegram open the search box and look for <strong>@BotFather</strong> (it has a blue tick). Press <strong>Start</strong>.',
        'Send the message <code>/newbot</code>.',
        'BotFather asks for a <strong>name</strong>: type anything, for example <code>My TDS Bot</code>.',
        'BotFather asks for a <strong>username</strong>. Type exactly:',
      ]),
      pre(example),
      para('It must end with <code>bot</code>, start with a letter, use only letters, digits and underscores, and contain your tag. The one above does all four.'),
      para('BotFather replies "Done! Congratulations on your new bot" and shows a long <strong>token</strong>.'),
      note('<strong>Keep the token secret.</strong> Anyone with it controls your bot. The exam never asks for it. Do not paste it into the exam, a chat, or public code.'),
    ].join('')),
    card('Step 3: check the public link, then submit', steps([
      `Open <code>${url}</code> in a browser. The page must show your bot and a <strong>Start Bot</strong> or "Send Message" button.`,
      'Paste that link in the exam box, press <strong>Check</strong>, then <strong>Save</strong>.',
      'Telegram lookups are rate-limited: if Check complains, wait a minute and press it again.',
    ])),
    card('If something goes wrong', bullets([
      `<strong>"Sorry, this username is already taken":</strong> keep your tag but change the letters around it, for example <code>my_${tag}_bot</code>. The link to submit changes to match.`,
      '<strong>Invalid username:</strong> check it ends with <code>bot</code> and has no spaces or dashes.',
      '<strong>The link page has no Start button:</strong> wait a minute and reload; make sure you typed the username exactly.',
      'Bot usernames are public: do not put your roll number or full name in it.',
    ])),
  ];
  const guide = page({ title, chips: [{ text: tag, tone: 'ok' }, { text: '1 mark' }], sections });
  return guideResult({ answer: url, variant: 'Student action: create the bot with BotFather', guide, debug: { tag, username: example } });
}
