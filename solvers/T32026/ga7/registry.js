import * as q01 from './q01-diamond-price.js';
import * as q02 from './q02-cloudflare-worker.js';
import * as q03 from './q03-cloudflare-pages.js';
import * as q04 from './q04-huggingface-spaces.js';
import * as q05 from './q05-telegram-bot.js';
import * as q06 from './q06-juice-shop-flags.js';
import * as q07 from './q07-leaky-notes-api.js';
import * as q08 from './q08-jwt-triage.js';
import * as q09 from './q09-cvss-score.js';
import * as q10 from './q10-git-secret.js';
import * as q11 from './q11-mcp-tool-review.js';
import { withHub } from './live.js';
import { wrapSolverModule } from './runtime.js';

// Same order as the official bundle (exam-tds-2026-09-ga7.js). Q1, Q6, Q8, Q9, Q10 and Q11 are computed for the student;
// Q2 to Q5 need the student's own cloud / Telegram accounts, so they get exact personalised files plus a child-level guide;
// Q7 (the notes API) builds its Worker from the live helper hub. Every question asks the live GA7 API (tds-roe-solver-api,
// /t3ga7) and shows "Confirmed by the live API" when it agrees; the browser's own result is the fallback and the cross-check.
const liveQuestions = [[q01, 'q1'], [q02, 'q2'], [q03, 'q3'], [q04, 'q4'], [q05, 'q5'], [q06, 'q6'], [q07, null], [q08, 'q8'], [q09, 'q9'], [q10, 'q10'], [q11, 'q11']];
export const solvers = liveQuestions.map(([module, question]) => wrapSolverModule(question ? withHub(module, question) : module));

export const metadata = {
  exam: 'ga7',
  term: 'T32026',
  officialSource: 'exam-tds-2026-09-ga7.js',
  questionCount: 11,
};
