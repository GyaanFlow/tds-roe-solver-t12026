import { IDS } from './generators.js';
import { card, guideResult, note, page, para } from './ga7-ui.js';

export const id = IDS.idor;
export const title = 'Q7: Fix a leaky notes API';

// Deliberately a placeholder: this question needs the student's own hosted API, which is being added separately.
export async function solve() {
  const sections = [
    card('Coming soon', [
      para('This question asks you to deploy a fixed Cloudflare Worker (a notes API where one user can read another user\'s notes). It needs the hosted helper API of this portal, which is being added separately.'),
      note('Nothing is needed from you here yet. Come back to this question later; the other ten GA7 questions are ready.'),
    ].join(''), 'accent'),
  ];
  return guideResult({
    answer: 'Not available yet: this question needs the hosted API that is being added to the portal.',
    variant: 'Placeholder (hosted API pending)',
    guide: page({ title, chips: [{ text: 'Pending', tone: 'warn' }, { text: '1 mark' }], sections }),
    debug: { skipped: true },
  });
}
