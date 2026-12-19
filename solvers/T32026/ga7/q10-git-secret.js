import { IDS, gitValues } from './generators.js';
import { bullets, card, note, page, para, pre, solvedResult, steps, table } from './ga7-ui.js';

export const id = IDS.git;
export const title = 'Q10: Review a credential in Git history';

const TYPE_TEXT = {
  api_token: 'a token that lets a program call a service (<code>SERVICE_TOKEN</code>, label <code>tok</code>)',
  database_password: 'a password for a database (<code>DATABASE_PASSWORD</code>, label <code>db</code>)',
  signing_key: 'a private key used to sign things (<code>SIGNING_PRIVATE_KEY</code>, label <code>sign</code>)',
};

export async function solve(email) {
  const { type, variable, label, word, hash } = gitValues(email);
  const action = 'revoke';
  const answer = `${hash} ${type} ${action}`;

  const sections = [
    card('What to paste', [
      para('Three things, in this order, separated by spaces: the full 40-character commit hash, the credential type, and the action.'),
      pre(answer),
      table(['Part', 'Value', 'Why'], [
        ['Commit hash', `<code>${hash}</code>`, `The <strong>oldest</strong> commit (the one at the bottom of the list), titled "Configure ${word} deployment", is where the line <code>${variable} = "[REDACTED ${label} value]"</code> first appears.`],
        ['Type', `<code>${type}</code>`, `The name <code>${variable}</code> and the label <code>${label}</code> tell you it is ${TYPE_TEXT[type]}.`],
        ['Action', `<code>${action}</code>`, 'The repository was public, so the credential was already visible. Only invalidating (or rotating) it makes the leaked copy useless.'],
      ]),
    ].join(''), 'accent'),
    card('How to read the log yourself', steps([
      'The list is <strong>newest first</strong>: the top commit is the latest, the bottom commit is the oldest.',
      'Lines starting with <code>+</code> were added, lines starting with <code>-</code> were removed.',
      `Look for the line that contains <code>[REDACTED ...]</code> with a <code>+</code> in front. The first time it is added (the lowest one in the list) is the commit you need. Later commits that remove it (the <code>-</code> line) do not matter for this part.`,
      'Ignore decoys: a line such as <code>YOUR_VALUE_HERE</code> is a sample, not a real credential.',
      'The word after "REDACTED" (<code>tok</code>, <code>db</code> or <code>sign</code>) tells you the type.',
    ])),
    card('Why "revoke" and not "delete" or "rewrite"?', bullets([
      '<strong>delete</strong> only removes it from the current files. Git history still holds it, so anyone can read the old commit.',
      '<strong>rewrite</strong> (rewriting history) removes it from your copy, but forks, clones and caches of a public repository may already have it.',
      '<strong>revoke</strong> invalidates the credential, so even a copied one stops working. That is always the first action, and the others come after.',
    ])),
    note('Real life: after revoking, create a new credential, keep it out of the repository (use environment variables or a secret manager), and then clean the history if needed.'),
  ];
  const guide = page({ title, chips: [{ text: type, tone: 'ok' }, { text: '1 mark' }], sections });
  return solvedResult({ answer, variant: 'First-added commit, credential type, revoke', title, guide, debug: { type, hash, action } });
}
