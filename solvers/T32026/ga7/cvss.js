// CVSS 3.1 base score, written from the FIRST specification (section 7.1 and Appendix A), plus the plain-language meaning of every
// metric value exactly as the exam page words it.
export const METRICS = {
  AV: { name: 'Attack Vector', values: { N: 'Network: exploitable remotely over the internet', A: 'Adjacent: the attacker must be on the same local network (for example the same Wi-Fi)', L: 'Local: the attacker must already be on the machine', P: 'Physical: the attacker must physically touch the device' } },
  AC: { name: 'Attack Complexity', values: { L: 'Low: works every time, no special conditions', H: "High: needs conditions outside the attacker's control (a race, a rare configuration)" } },
  PR: { name: 'Privileges Required', values: { N: 'None: no account needed', L: 'Low: an ordinary user account', H: 'High: administrator-level access' } },
  UI: { name: 'User Interaction', values: { N: 'None: no other person has to do anything', R: 'Required: a user must click, open or approve something' } },
  S: { name: 'Scope', values: { U: 'Unchanged: the impact stays within one security authority', C: 'Changed: the impact reaches resources governed by a different security authority' } },
  C: { name: 'Confidentiality impact', values: { H: 'High: total loss of confidential data', L: 'Low: some data is exposed', N: 'None' } },
  I: { name: 'Integrity impact', values: { H: 'High: the attacker can change anything', L: 'Low: some data can be changed', N: 'None' } },
  A: { name: 'Availability impact', values: { H: 'High: the component can be shut down completely', L: 'Low: performance is reduced', N: 'None' } },
};
export const KEYS = ['AV', 'AC', 'PR', 'UI', 'S', 'C', 'I', 'A'];

const WEIGHT = {
  AV: { N: 0.85, A: 0.62, L: 0.55, P: 0.2 },
  AC: { L: 0.77, H: 0.44 },
  UI: { N: 0.85, R: 0.62 },
  CIA: { H: 0.56, L: 0.22, N: 0 },
  PR_UNCHANGED: { N: 0.85, L: 0.62, H: 0.27 },
  PR_CHANGED: { N: 0.85, L: 0.68, H: 0.5 },
};

/** Round up to one decimal the way the specification does it (avoids floating point surprises such as 4.000000001). */
export function roundUp(value) {
  const whole = Math.round(value * 100000);
  return whole % 10000 === 0 ? whole / 100000 : (Math.floor(whole / 10000) + 1) / 10;
}

export function severity(score) {
  if (score === 0) return 'None';
  if (score <= 3.9) return 'Low';
  if (score <= 6.9) return 'Medium';
  if (score <= 8.9) return 'High';
  return 'Critical';
}

export function parseVector(vector) {
  const parts = String(vector ?? '').trim().split('/');
  if (parts[0] !== 'CVSS:3.1') throw new Error('The vector must start with CVSS:3.1');
  const metrics = {};
  for (const part of parts.slice(1)) {
    const [key, value] = part.split(':');
    if (!METRICS[key] || !METRICS[key].values[value] || key in metrics) throw new Error(`Bad metric: ${part}`);
    metrics[key] = value;
  }
  if (KEYS.some((key) => !(key in metrics))) throw new Error('The vector needs all eight metrics.');
  return metrics;
}

export function baseScore(metrics) {
  const changed = metrics.S === 'C';
  const iss = 1 - (1 - WEIGHT.CIA[metrics.C]) * (1 - WEIGHT.CIA[metrics.I]) * (1 - WEIGHT.CIA[metrics.A]);
  const impact = changed ? 7.52 * (iss - 0.029) - 3.25 * (iss - 0.02) ** 15 : 6.42 * iss;
  const privileges = (changed ? WEIGHT.PR_CHANGED : WEIGHT.PR_UNCHANGED)[metrics.PR];
  const exploitability = 8.22 * WEIGHT.AV[metrics.AV] * WEIGHT.AC[metrics.AC] * privileges * WEIGHT.UI[metrics.UI];
  if (impact <= 0) return 0;
  return roundUp(Math.min(changed ? 1.08 * (impact + exploitability) : impact + exploitability, 10));
}

/** "CVSS:3.1/AV:N/... 7.5 High": the format the exam asks for. */
export function cvssAnswer(vector) {
  const score = baseScore(parseVector(vector));
  return { score, rating: severity(score), text: `${vector} ${score.toFixed(1)} ${severity(score)}` };
}
