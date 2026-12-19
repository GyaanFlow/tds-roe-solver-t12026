// Puts the live GA7 helper hub in front of every question. The hub is asked for the same reply the browser computes; when
// they agree the guide says "Confirmed by the live API". The browser's own result is always kept (it was checked against the
// real exam page), so a sleeping, offline or disagreeing hub can never break or change a result.
import { hubAnswers, wakeHub } from './api-client.js';

const text = (value) => String(value ?? '').trim();

// What must agree for each question. `answer` questions compare the pasted text; deploy questions compare the student's values.
export const CHECKS = {
  q1: (hub, local) => text(hub.answer) === text(local.answer),
  q2: (hub, local) => hub.word === local.debug?.word && hub.code === local.debug?.code && hub.op === local.debug?.op,
  q3: (hub, local) => hub.word === local.debug?.word && hub.code === local.debug?.code,
  q4: (hub, local) => hub.word === local.debug?.word && hub.code === local.debug?.code && hub.op === local.debug?.op,
  q5: (hub, local) => hub.tag === local.debug?.tag && hub.example === local.debug?.username,
  q6: (hub, local) => text(hub.answer) === text(local.answer),
  q8: (hub, local) => text(hub.answer) === text(local.answer),
  q9: (hub, local) => text(hub.answer) === text(local.answer),
  q10: (hub, local) => text(hub.answer) === text(local.answer),
  q11: (hub, local) => text(hub.answer) === text(local.answer),
};

const CHIP = '<span class="p1-chip ok">Live from API</span>';
const BUILT_IN = '<span class="p1-chip warn">Built-in copy</span>';
const mark = (local, chip, hub, extra = {}) => {
  const guide = typeof local.guide === 'string' ? local.guide.replace('</h2>', `</h2>${chip}`) : local.guide;
  const answerDisplay = local.answerDisplay === local.guide ? guide : local.answerDisplay;
  return { ...local, guide, answerDisplay, debug: { ...local.debug, hub, ...extra } };
};

export function withHub(module, question) {
  const check = CHECKS[question];
  return {
    ...module,
    async solve(email, ...rest) {
      const local = await module.solve(email, ...rest);
      if (!local || (local.type !== 'solved' && local.type !== 'guide')) return local;
      wakeHub();
      let hub = null;
      try { hub = await hubAnswers(email, question); } catch { hub = null; }
      if (!hub) return mark({ ...local, variant: `${local.variant} (built-in copy)` }, BUILT_IN, 'unavailable');
      // Q1 needs a 3 MB download in the browser; when that failed, the hub's precomputed number is the result.
      if (question === 'q1' && local.type === 'guide' && /^\d{1,9}$/.test(text(hub.answer))) {
        const answer = text(hub.answer);
        return {
          type: 'solved', answer, variant: `Mean price, cut ${hub.cut}, colour ${hub.color} (from the live API)`, guide: local.guide,
          answerDisplay: `### ${module.title}\n\n\`\`\`text\n${answer}\n\`\`\``, debug: { ...local.debug, hub: 'used', hubOrigin: hub.origin },
        };
      }
      if (local.type !== 'solved' && ['q1', 'q6', 'q8', 'q9', 'q10', 'q11'].includes(question)) return { ...local, debug: { ...local.debug, hub: 'unused' } };
      let agrees = false;
      try { agrees = Boolean(check(hub, local)); } catch { agrees = false; }
      if (!agrees) {
        const warning = `The live API replied differently for ${question}; the browser's own calculation is shown.`;
        return mark({ ...local, variant: `${local.variant} (built-in copy)` }, BUILT_IN, 'mismatch', { hubOrigin: hub.origin, warnings: [...(local.debug?.warnings || []), warning] });
      }
      return mark({ ...local, variant: `${local.variant} (live from API)` }, CHIP, 'match', { hubOrigin: hub.origin });
    },
  };
}
