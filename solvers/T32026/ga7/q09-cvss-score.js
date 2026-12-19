import { IDS, cvssValues } from './generators.js';
import { KEYS, METRICS, cvssAnswer } from './cvss.js';
import { bullets, card, link, note, page, para, pre, solvedResult, steps, table } from './ga7-ui.js';

export const id = IDS.cvss;
export const title = 'Q9: Score a vulnerability with CVSS 3.1';

export async function solve(email) {
  const { component, metrics, vector } = cvssValues(email);
  const result = cvssAnswer(vector);

  const sections = [
    card(`Your vulnerability: ${component}`, [
      para('Paste this single line (vector, score, rating, separated by spaces):'),
      pre(result.text),
      table(['Letter', 'Metric', 'Your value', 'What it means'], KEYS.map((key) => [`<code>${key}</code>`, METRICS[key].name, `<code>${metrics[key]}</code>`, METRICS[key].values[metrics[key]]])),
    ].join(''), 'accent'),
    card('How the score is built', [
      para('The <strong>vector</strong> is the eight letters in a fixed order, starting with <code>CVSS:3.1</code>. The page describes your vulnerability in words, in a mixed-up order. Match each sentence to the letter in the table above, then write them in the order <code>AV / AC / PR / UI / S / C / I / A</code>.'),
      para('The <strong>score</strong> comes from the official CVSS 3.1 formula: it mixes how easy the attack is (Attack Vector, Complexity, Privileges, User Interaction) with how bad the damage is (Confidentiality, Integrity, Availability), and <strong>always rounds up</strong> to one decimal place. A calculator does it for you: ' + link('https://www.first.org/cvss/calculator/3-1', 'FIRST CVSS 3.1 calculator') + '. Click the same values and compare its number with ' + `<strong>${result.score.toFixed(1)}</strong>.`),
      table(['Score', 'Rating'], [['0.0', 'None'], ['0.1 to 3.9', 'Low'], ['4.0 to 6.9', 'Medium'], ['7.0 to 8.9', 'High'], ['9.0 to 10.0', 'Critical']]),
      para(`Your score <strong>${result.score.toFixed(1)}</strong> is rated <strong>${result.rating}</strong>.`),
    ].join('')),
    card('Common mistakes', bullets([
      'Writing the metrics in the order of the page text instead of <code>AV AC PR UI S C I A</code>.',
      'Rounding to the nearest decimal instead of <strong>up</strong> (CVSS 3.1 uses a special round-up).',
      'Using the older 3.0 calculator or leaving out <code>CVSS:3.1/</code> at the start.',
      'Forgetting the score must keep one decimal, for example <code>9.0</code> rather than <code>9</code>.',
    ])),
  ];
  const guide = page({ title, chips: [{ text: `${result.score.toFixed(1)} ${result.rating}`, tone: 'ok' }, { text: '1 mark' }], sections });
  return solvedResult({ answer: result.text, variant: 'CVSS 3.1 vector, base score and rating', title, guide, debug: { vector, score: result.score, rating: result.rating } });
}
