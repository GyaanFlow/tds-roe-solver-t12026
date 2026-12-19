import { IDS, JUICE_DESCRIPTIONS, juiceFlag, juiceValues } from './generators.js';
import { bullets, card, details, link, note, page, para, pre, solvedResult, steps, table } from './ga7-ui.js';

export const id = IDS.juice;
export const title = 'Q6: Capture three Juice Shop flags';

const HINTS = {
  'Confidential Document': 'Open the shop\'s "About Us" page: it links to a legal document. Look at the address of that link and try the folder that holds it (remove the file name).',
  'Exposed Metrics': 'Monitoring tools usually read a page called <code>/metrics</code>. Open <code>http://localhost:3000/metrics</code>.',
  'Error Handling': 'Make the shop fail on purpose: for example open <code>http://localhost:3000/rest/qwertz</code> or log in with a single quote <code>\'</code> as the email.',
  'Login Admin': 'On the Login page use SQL injection in the email box: <code>\' or 1=1--</code> with any password.',
  'Password Strength': 'The admin email is <code>admin@juice-sh.op</code>. The password is a very weak, common one: try a short list of obvious ones.',
  'View Basket': 'Log in, open your basket, then in DevTools &rarr; Application &rarr; Session Storage change the <code>bid</code> number to another number and reload the basket.',
  'Forged Feedback': 'Open Contact Us, intercept the send request with your proxy, and change the user id to someone else\'s before sending.',
  'Database Schema': 'The search box talks to the database. Inject a UNION query against <code>sqlite_master</code> (see the course page on Injection).',
  'User Credentials': 'Same trick as the schema: a UNION query that reads the <code>Users</code> table through the search box.',
};

export async function solve(email) {
  const { key, challenges } = juiceValues(email);
  const flags = [];
  for (const name of challenges) flags.push({ name, flag: await juiceFlag(key, name) });
  const answer = flags.map(({ name, flag }) => `${name}: ${flag}`).join('\n');

  const sections = [
    card('Your personal values', table(['Item', 'Value'], [
      ['CTF key', `<code>${key}</code>`],
      ...challenges.map((name) => [`Challenge`, `<strong>${name}</strong>: ${JUICE_DESCRIPTIONS[name]}`]),
    ]), 'accent'),
    card('How the flags work (you can calculate them)', [
      para('Juice Shop makes each flag by locking the <strong>challenge name</strong> with your <strong>CTF key</strong> (a method called HMAC-SHA1) and writing the result as 40 letters and digits. The exam says so openly: the flag "can be calculated from these two public values". The portal has done this for you; the three lines are in the result panel above.'),
      para('To check them yourself, run this in a terminal that has Node.js (one line per challenge):'),
      pre(challenges.map((name) => `node -e "console.log(require('crypto').createHmac('sha1','${key}').update('${name}').digest('hex'))"`).join('\n')),
      note('Your key is personal. A flag made with someone else\'s key is rejected, so never reuse a friend\'s lines.'),
    ].join('')),
    card('What to paste into the exam', [
      para('One line per challenge, with its name, a colon and the flag:'),
      pre(answer),
      para('Then press <strong>Check</strong> and <strong>Save</strong>.'),
    ].join('')),
    details('Want to earn them for real? Run Juice Shop and solve the three challenges', [
      note('Attack <strong>only</strong> your own Juice Shop on <code>localhost</code>. Never test any other site. Read the ' + link('https://tds.s-anand.net/2026-09/week-7/00-rules-of-engagement/', 'rules of engagement') + ' first. Lab 1 (your write-up of each bug and its fix) is marked separately, so doing this part helps you there.'),
      para('<strong>Start Juice Shop with Docker</strong> (safest; needs Docker Desktop):'),
      pre(`docker run --rm -p 127.0.0.1:3000:3000 -e NODE_ENV=ctf -e CTF_KEY="${key}" bkimminich/juice-shop`),
      para('No Docker? Download the 20.5.0 archive for your Node version from the Juice Shop releases page, unpack it, and in PowerShell run:'),
      pre(`$env:NODE_ENV = "ctf"; $env:CTF_KEY = "${key}"; npm start`),
      para('Open <code>http://localhost:3000</code>. The key must have no spaces and no new line. Port busy? Start with <code>PORT=3001</code>.'),
      para('<strong>Hints for your three challenges</strong> (finish each, then the shop shows a "challenge solved" banner with the flag):'),
      bullets(challenges.map((name) => `<strong>${name}:</strong> ${HINTS[name]}`)),
      para('The shop only shows a flag when it was started with your key. The course page ' + link('https://tds.s-anand.net/2026-09/week-7/01-lab-setup/', 'Lab Setup') + ' has a small <code>flags.py</code> script that prints every flag you have earned.'),
    ].join('')),
  ];
  const guide = page({ title, chips: [{ text: 'Flags calculated', tone: 'ok' }, { text: '1 mark' }], sections });
  return solvedResult({ answer, variant: 'HMAC-SHA1 flags from your CTF key', title, guide, debug: { key, challenges } });
}
