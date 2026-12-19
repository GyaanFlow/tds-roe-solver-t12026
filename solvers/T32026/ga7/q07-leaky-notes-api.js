import { IDS, idorValues } from './generators.js';
import { hubAnswers, t3ga7Path, wakeHub } from './api-client.js';
import { HUB_ORIGIN, notesWorkerJs, notesWranglerJson, trustHubWorker } from './notes-api.js';
import { bullets, card, details, guideResult, link, note, page, para, pre, steps, table } from './ga7-ui.js';

export const id = IDS.idor;
export const title = 'Q7: Fix a leaky notes API';

export async function solve(email) {
  const values = idorValues(email);
  const { word, users } = values;
  const name = `${word}-notes`;
  const [a, b] = users;
  // Wake the free helper server, then ask it for this student's files. Its reply is used only after it passes the checks in
  // trustHubWorker; if it is asleep, offline or odd, the built-in copy of the same Worker is shown instead.
  wakeHub();
  const hub = await hubAnswers(email, 'q7');
  const fromHub = trustHubWorker(hub, values);
  const origin = hub?.origin || HUB_ORIGIN;
  const file = (folder, fileName) => `curl.exe -fsS "${origin}${t3ga7Path(email, `/files/${folder}/${fileName}`)}" -o ${fileName}`;
  const worker = fromHub ? hub.worker_js : notesWorkerJs(values);

  const sections = [
    card('Your personal values', table(['Item', 'Value'], [
      ['Word (must be inside your URL)', `<code>${word}</code>`],
      ['Worker name to use', `<code>${name}</code>`],
      [`${a.name}'s token`, `<code>${a.token}</code>`],
      [`${b.name}'s token`, `<code>${b.token}</code>`],
      [`${a.name} owns notes`, a.notes.map((n) => `<code>${n.id}</code>`).join(', ')],
      [`${b.name} owns notes`, b.notes.map((n) => `<code>${n.id}</code>`).join(', ')],
    ]), 'accent'),
    card('What was wrong with the starter (the learning part)', bullets([
      '<strong>No ownership check:</strong> any logged-in user could read any note. The fix: a note is only returned when <code>note.owner</code> equals the caller. This bug is called IDOR.',
      '<strong>Missing note crashed the server (500):</strong> the code read <code>note.owner</code> of nothing. The fix: look up safely and return <code>404</code>.',
      '<strong>Weak login:</strong> it took the second word of the header, whatever the first word was, and never used the user it looked up. The fix: only <code>Bearer &lt;token&gt;</code> counts, and unknown tokens get <code>401</code>.',
      '<strong>404 told secrets:</strong> "not yours" and "does not exist" must look exactly the same, otherwise attackers can learn which ids exist.',
      '<strong>Preview fetched anything / ignored the caller (SSRF):</strong> now it needs a valid token, and only the approved address <code>https://example.com/</code> is ever fetched, with redirects off.',
    ])),
    card('Step 1 (easiest): deploy in the Cloudflare dashboard', [
      steps([
        `Make a free account at ${link('https://dash.cloudflare.com/sign-up', 'dash.cloudflare.com')} (no card needed for Workers).`,
        `Open <strong>Workers &amp; Pages</strong> &rarr; <strong>Create</strong> &rarr; <strong>Create Worker</strong>. Name it exactly <code>${name}</code> and press <strong>Deploy</strong>.`,
        'Press <strong>Edit code</strong>, delete everything and paste the code below. Press <strong>Deploy</strong> again.',
        `Your address looks like <code>https://${name}.YOURNAME.workers.dev</code>. It contains your word, so the name rule is met.`,
      ]),
      pre(worker),
    ].join('')),
    details('Prefer the terminal? Same code with Wrangler', [
      para('Make a folder with two files. <strong>wrangler.jsonc</strong>:'),
      pre(notesWranglerJson(word)),
      para('<strong>worker.js</strong> is the code above. You can also download both ready-made from the helper server (open ' + link(`${HUB_ORIGIN}/t3ga7/health`, 'its health link') + ' first so it wakes up):'),
      pre(`mkdir q7\ncd q7\n${file('q7', 'worker.js')}\n${file('q7', 'wrangler.jsonc')}\nnpx wrangler login\nnpx wrangler deploy`),
      para('Wrangler prints your address at the end.'),
    ].join('')),
    details('No Cloudflare account? Use a Hugging Face Docker Space instead', [
      para(`The helper server also makes a Python version. Open its health link (${link(`${HUB_ORIGIN}/t3ga7/health`, 'wake it')}) so it is awake, then in a terminal:`),
      pre(`mkdir q7hf\ncd q7hf\n${['app.py', 'Dockerfile', 'requirements.txt', 'README.md'].map((f) => file('q7hf', f)).join('\n')}\npip install -U huggingface_hub\nhf auth login\nhf repos create ${name} --type space --sdk docker\n${['app.py', 'Dockerfile', 'requirements.txt', 'README.md'].map((f) => `hf upload YOURUSERNAME/${name} ${f} --repo-type space`).join('\n')}`),
      para(`Wait about a minute until the Space says <strong>Running</strong>. Submit <code>https://YOURUSERNAME-${name}.hf.space</code> (the <code>.hf.space</code> address, not the huggingface.co page). A sleeping free Space must be opened in a browser just before you press Check.`),
    ].join('')),
    card('Step 2: test it yourself before pressing Check', [
      para('Replace <code>URL</code> with your address. Every line should give the result written after the <code>#</code>.'),
      pre([
        `curl.exe -i "URL/notes/${a.notes[0].id}" -H "Authorization: Bearer ${a.token}"      # 200 with owner and text`,
        `curl.exe -i "URL/notes/${b.notes[0].id}" -H "Authorization: Bearer ${a.token}"      # 404 (not yours)`,
        `curl.exe -i "URL/notes/999999" -H "Authorization: Bearer ${a.token}"      # 404, same body as the line above`,
        `curl.exe -i "URL/notes/${a.notes[0].id}"      # 401`,
        `curl.exe -i "URL/notes/${a.notes[0].id}" -H "Authorization: Basic ${a.token}"      # 401`,
        `curl.exe -i "URL/notes/abc" -H "Authorization: Bearer ${a.token}"      # 400`,
        'curl.exe -i "URL/preview?url=https://example.com/"      # 401',
        `curl.exe -i "URL/preview?url=https://example.com/" -H "Authorization: Bearer ${a.token}"      # 200 {"status":200}`,
        `curl.exe -i "URL/preview?url=http://169.254.169.254/" -H "Authorization: Bearer ${a.token}"      # 400, nothing fetched`,
      ].join('\n')),
      para('Then paste the address in the exam box, press <strong>Check</strong> (it lists every failing rule together), and <strong>Save</strong> when it passes.'),
    ].join('')),
    card('If something goes wrong', bullets([
      '<strong>Everything is 404:</strong> you submitted the wrong kind of link. Use the <code>workers.dev</code> or <code>.hf.space</code> address.',
      `<strong>Name rule fails:</strong> the Worker must be called <code>${name}</code>; do not rename it.`,
      '<strong>The helper server does not reply:</strong> it sleeps when idle. Open its health link, wait a minute, retry. The code in this guide needs no server at all.',
      '<strong>Preview gives 502:</strong> <code>example.com</code> was briefly unreachable; try again. Redirects stay off on purpose.',
      'Your tokens and the <code>NOTE-</code> code identify you. Do not leave them in public repositories.',
    ])),
    note('Fix the code yourself first if you can: compare the starter on the exam page with the bullet list above. The finished code is here so nobody is stuck.'),
  ];
  const guide = page({ title, chips: [{ text: word, tone: 'ok' }, { text: fromHub ? 'Code from the live helper server' : 'Built-in code (helper server asleep)', tone: fromHub ? 'ok' : 'warn' }, { text: '1 mark' }], sections });
  return guideResult({
    answer: `Deploy the fixed Worker named ${name}, then paste its address: https://${name}.<your-subdomain>.workers.dev`,
    variant: 'Student deploy: fixed notes API (Worker or Hugging Face Space)',
    guide,
    debug: { word, name, users: users.map((u) => u.name), source: fromHub ? `hub ${origin}` : 'built-in copy', hubReached: Boolean(hub) },
  });
}
