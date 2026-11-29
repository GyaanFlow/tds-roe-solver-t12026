// T3 2026 ROE (Sunday 29 November 2026). Every question is played live and marked on the exam's game servers. The exam rules
// allow code and automation: Air Guitar and Sign Language have console scripts; the other questions are guides.
// Facts about marks and times come from exam-tds-2026-09-roe.js and the maze's public timetable.
import { page, card, details, escapeHtml } from '../p1/ui.js';
import { AIR_GUITAR_SCRIPT } from './air-guitar-script.js';
import { SIGN_LANGUAGE_SCRIPT } from './sign-language-script.js';

const pre = (text) => `<pre><code>${escapeHtml(text)}</code></pre>`;
const list = (items) => `<ol>${items.map((item) => `<li>${item}</li>`).join('')}</ol>`;
const bullets = (items) => `<ul>${items.map((item) => `<li>${item}</li>`).join('')}</ul>`;

// The chip says when a window has passed, so the page never invites anyone into a closed question.
const MAZE_ENTRY_ENDS = Date.parse('2026-11-29T13:15:00+05:30');
const GAMES_END = Date.parse('2026-11-29T14:00:00+05:30');
export function timeChip(isMaze, now = Date.now()) {
  if (isMaze) return now < MAZE_ENTRY_ENDS ? { text: 'Enter 1:00 to 1:15 PM IST, 29 Nov', tone: 'warn' } : { text: 'Entry closed 1:15 PM IST, 29 Nov', tone: 'bad' };
  return now < GAMES_END ? { text: 'By 1:45 PM IST, 29 Nov', tone: 'warn' } : { text: 'Closed 29 Nov', tone: 'bad' };
}

const GAME_DEADLINE = 'Finish by <strong>1:45 PM IST</strong> on 29 November (2:00 PM with a time accommodation).';
const HAND_IN = list([
  'On the exam page select <strong>Open</strong> for this game. The link is yours only and works for 20 minutes; reload the page for a new one.',
  'Play in the new tab.',
  'Return to the exam page, select <strong>Get my result</strong>, then <strong>Check</strong>, then <strong>Save</strong>.',
]);
const CAMERA = bullets([
  'Use a laptop with Chrome or Edge and allow the camera (the padlock icon beside the address shows permissions).',
  'Close Zoom, Meet, Teams and other camera apps first.',
  'Face a lamp or window; keep the background plain and your whole hand inside the picture.',
]);
const TROUBLE = bullets([
  '<strong>Game will not open:</strong> reload the exam page and use the new link; allow pop-ups.',
  '<strong>"Not finished a round yet":</strong> complete a round or submit your recording inside the game, then select Get my result again.',
  '<strong>Browser closed:</strong> results are kept on the game server; reload and select Get my result.',
]);

const TOOLBOX = [
  ['Add up a column of a CSV file saved as data.csv (type the column name when asked)', "python -c \"import csv;c=input('column: ').strip();r=csv.DictReader(open('data.csv',encoding='utf-8-sig',newline=''));print(sum(float((x[c] or '0').replace(',','')) for x in r))\""],
  ['SHA-256 of an exact piece of text', "python -c \"import hashlib;print(hashlib.sha256(input('text: ').encode()).hexdigest())\""],
  ['Try every Caesar shift', "python -c \"s=input('text: ');[print(k,''.join(chr((ord(c)-(65 if c.isupper() else 97)-k)%26+(65 if c.isupper() else 97)) if c.isascii() and c.isalpha() else c for c in s)) for k in range(26)]\""],
  ['Decode Base64', "python -c \"import base64;print(base64.b64decode(input('base64: ')+'==').decode(errors='replace'))\""],
  ['Subnet details', "python -c \"import ipaddress as i;n=i.ip_network(input('address/prefix: '),strict=False);print(n.network_address,n.broadcast_address,n.netmask,n.num_addresses)\""],
  ['Count lines of log.txt that contain a word', "python -c \"w=input('word: ');print(sum(w in line for line in open('log.txt',encoding='utf-8-sig',errors='replace')))\""],
];

function build({ id, title, marks, sections, summary, chipText = 'You play it yourself' }) {
  return {
    id,
    title,
    async solve() {
      return {
        type: 'guide',
        answer: summary,
        variant: 'Step-by-step guide',
        guide: page({ title, chips: [{ text: `${marks} marks`, tone: 'ok' }, timeChip(id === 'q-maze-roe'), { text: chipText, tone: '' }], sections }),
        answerDisplay: `### ${title}\n\n${summary}`,
        debug: { question: id },
      };
    },
  };
}

export const solvers = [
  build({
    id: 'q-maze-roe',
    title: 'The maze: find tasks and solve them',
    marks: 250,
    summary: 'Enter between 1:00 and 1:15 PM IST on 29 November. You then have 45 minutes. The most marks of the exam are here.',
    sections: [
      card('Do this first', list([
        'Use a laptop. Open the exam page and select <strong>Open the maze</strong> between <strong>1:00 and 1:15 PM IST</strong>. After that you cannot enter.',
        'Your 45 minutes start when you enter and <strong>do not stop</strong> if you close the tab. You can go back in until the time is up.',
        'Select <strong>?</strong> at the top of the maze and read the rules, including what help is allowed.',
      ]), 'accent'),
      card('Spend your minutes well', bullets([
        'There are more tasks than you can finish. Prefer <strong>high marks for little time</strong>; leave a task that is stuck after about 3 minutes.',
        'Read each task to the end before working: units, rounding, case and output format matter.',
        'Keep a note of rooms, codes and facts you see; later tasks may ask about them.',
        'Be careful with one-way doors, one-attempt tasks and anything that spends marks: read before you confirm.',
        'If the maze asks you to sign in with Google again, do it yourself straight away.',
      ])),
      card('Record your marks', list([
        'On the exam page select <strong>Get my result from the maze</strong>, then <strong>Check</strong>, then <strong>Save</strong>. Do it once midway and again at the end.',
        'The maze keeps every mark on its server, so your marks do not depend on Save.',
      ])),
      details('Quick commands for calculation tasks (Python 3)', `<p>Run in a terminal and check the task's exact wording before using a result.</p>${TOOLBOX.map(([name, command]) => `<p><strong>${escapeHtml(name)}</strong></p>${pre(command)}`).join('')}`),
      details('If something goes wrong', bullets([
        '<strong>Link expired:</strong> it works for 20 minutes; reload the exam page and open the new one. Never share it.',
        '<strong>Connection dropped:</strong> reload and go back in; the clock keeps running.',
        '<strong>"You have not entered a maze yet":</strong> open the maze and enter it first.',
      ])),
    ],
  }),
  build({
    id: 'q-air-guitar',
    title: 'Air Guitar',
    marks: 15,
    summary: 'Copy the script from the guide, open the Air Guitar game page, press Ctrl + Shift + J, paste, press Enter and stay on that tab. Then Get my result, Check, Save.',
    chipText: 'Console script',
    sections: [
      card('Before you start', bullets([
        'You need a <strong>laptop or computer</strong> with Chrome or Edge. A phone cannot do this.',
        'Be quick: the game closes at <strong>1:45 PM IST</strong> on 29 November (2:00 PM with a time accommodation).',
        'The round takes about <strong>1 minute</strong>. The exam rules allow code and automation.',
      ])),
      card('Step 1: copy the script', `<p>Press the small <strong>Copy</strong> button above the black box.</p>${pre(AIR_GUITAR_SCRIPT)}`, 'accent'),
      card('Step 2: run it', list([
        'Open your <a href="https://exam.sanand.workers.dev/tds-2026-09-roe" target="_blank" rel="noopener noreferrer">ROE exam page</a> and sign in with your IIT Madras account.',
        'Find <strong>Air Guitar</strong> and press <strong>Open Air Guitar</strong>. A new tab opens.',
        'Wait until you see the big <strong>Play</strong> button. Click once on an empty part of that page. Do <strong>not</strong> press Play.',
        'Press <strong>Ctrl + Shift + J</strong> (Mac: <strong>Cmd + Option + J</strong>). A box called the Console opens.',
        'Click in the Console, paste (<strong>Ctrl + V</strong>) and press <strong>Enter</strong>. If it refuses the paste, type <code>allow pasting</code>, press Enter, then paste again.',
        'Now <strong>do not switch tabs or minimise the window</strong>. Watch the notes play for about a minute.',
        'When the score appears, go back to the exam tab.',
      ])),
      card('Step 3: save your marks', list([
        'On the exam page, under Air Guitar, press <strong>Get my result</strong>.',
        'Press <strong>Check</strong>.',
        'Press <strong>Save</strong>. Done!',
      ])),
      details('It did not work', bullets([
        '<strong>"Open the Air Guitar page first":</strong> you pasted it on the wrong tab. Use the game tab.',
        '<strong>"Wait until the page has signed you in":</strong> wait for the Play button. If there is none, open the game again from the exam page.',
        '<strong>"Start refused":</strong> read the reason shown; after the closing time no new round can start.',
        '<strong>Nothing happens after the countdown, or a low score:</strong> reload the game page, click on it once, paste again and stay on the tab.',
        '<strong>"Your round was not saved":</strong> check your internet and run it again. Only your best round counts.',
      ])),
      card('Or play it yourself', `<p>Notes slide down four lanes. When a note reaches the line, strike the air above that lane. No webcam? The keyboard also works.</p><p>Your marks are your best score × 15. ${GAME_DEADLINE}</p>${HAND_IN}`),
      card('Score higher', bullets(['Play one round to learn the timing, then a second one seriously.', 'Sit back so all four lanes are reachable; use short, clear strikes.', 'Watch the line, not your hands. If the camera lags, try the keyboard.'])),
      details('Camera set-up', CAMERA),
      details('If something goes wrong', TROUBLE),
    ],
  }),
  build({
    id: 'q-sign-language',
    title: 'Sign Language',
    marks: 15,
    summary: 'Copy the script from the guide, open the Sign Language game page, press Ctrl + Shift + J, paste and press Enter. Then Get my result, Check, Save.',
    chipText: 'Console script',
    sections: [
      card('Before you start', bullets([
        'You need a <strong>laptop or computer</strong> with Chrome or Edge. No camera is needed for the script.',
        'The game closes at <strong>1:45 PM IST</strong> on 29 November (2:00 PM with a time accommodation).',
        'It takes about <strong>10 seconds</strong>. The exam rules allow code and automation.',
      ])),
      card('Step 1: copy the script', `<p>Press the small <strong>Copy</strong> button above the black box.</p>${pre(SIGN_LANGUAGE_SCRIPT)}`, 'accent'),
      card('Step 2: run it', list([
        'Open your <a href="https://exam.sanand.workers.dev/tds-2026-09-roe" target="_blank" rel="noopener noreferrer">ROE exam page</a> and sign in with your IIT Madras account.',
        'Find <strong>Sign Language</strong> and press <strong>Open Sign Language</strong>. A new tab opens.',
        'Wait until the page shows you are signed in and the practice letters appear.',
        'Press <strong>Ctrl + Shift + J</strong> (Mac: <strong>Cmd + Option + J</strong>). A box called the Console opens.',
        'Click in the Console, paste (<strong>Ctrl + V</strong>) and press <strong>Enter</strong>. If it refuses the paste, type <code>allow pasting</code>, press Enter, then paste again.',
        'Wait until it says <strong>Saved</strong> with your score.',
      ])),
      card('Step 3: save your marks', list([
        'Go back to the exam tab. Under Sign Language press <strong>Get my result</strong>.',
        'Press <strong>Check</strong>.',
        'Press <strong>Save</strong>. Done!',
      ])),
      details('It did not work', bullets([
        '<strong>"Open the Sign Language page first":</strong> you pasted it on the wrong tab.',
        '<strong>"Wait until the page has signed you in":</strong> wait, or open the game again from the exam page.',
        '<strong>"Not saved":</strong> read the reason after it. After the closing time no new round can start; otherwise reload and try again.',
      ])),
      card('Or sign it yourself', `<p>Spell <strong>I LOVE AI</strong> one letter at a time: I, L, O, V, E, A, I. A hand-tracking model reads your webcam.</p><p>Your marks are your best score × 15. ${GAME_DEADLINE}</p>${HAND_IN}`),
      card('Score higher', bullets(['Use the practice mode for every letter first and copy the shape the game shows.', 'Hold each shape still, palm towards the camera, hand about an arm\'s length from the screen.', 'A, E and O look alike to a camera: check the thumb position carefully.'])),
      details('Camera set-up', CAMERA),
      details('If something goes wrong', TROUBLE),
    ],
  }),
  build({
    id: 'q-celebrity-selfie',
    title: 'Celebrity Selfie',
    marks: 15,
    summary: 'Make your webcam picture show you together with the film actor the game gives you, then record 5 seconds. Classmates vote later.',
    sections: [
      card('How it works', `<p>Change your webcam picture so it shows <strong>you and that actor together</strong>. Any tools are allowed. Record 5 seconds of video without sound. Only your <strong>last</strong> submission counts.</p><p>Marks come from other students' votes. ${GAME_DEADLINE}</p>${HAND_IN}`, 'accent'),
      card('Ideas that read well in 5 seconds', bullets(['Quickest: show a picture of the actor on a phone or second screen beside your face and react to it.', 'With more time: use a virtual-camera tool such as OBS Studio to place the picture next to you.', 'One clear joke: copy a famous pose, share a snack, or ask for an autograph.', 'Keep it kind and respectful. Funny and creative beats perfect.'])),
      details('Camera set-up', CAMERA),
      details('If something goes wrong', TROUBLE),
    ],
  }),
  build({
    id: 'q-funny-singing',
    title: 'Funny Singing',
    marks: 15,
    summary: 'Sing "I love AI" as funnily as you can in up to 20 seconds. Sound only. Classmates vote later.',
    sections: [
      card('How it works', `<p>Sing the words <strong>“I love AI”</strong> in the funniest way you can, in up to 20 seconds. How funny it is counts, not how well you sing. Only your <strong>last</strong> submission counts.</p><p>Marks come from other students' votes. ${GAME_DEADLINE}</p>${HAND_IN}`, 'accent'),
      card('Ideas', bullets(['Pick one style: opera, sleepy lullaby, cricket commentator or an over-dramatic film song.', 'Build to a surprise ending in the last few seconds.', 'Record in a quiet room, close to the microphone, and listen once before submitting.'])),
      details('If something goes wrong', TROUBLE),
    ],
  }),
];

export const metadata = { exam: 'roe', term: 'T32026', officialSource: 'exam-tds-2026-09-roe.js', questionCount: 5 };
