// Ready-to-deploy files for the Cloudflare Worker, Cloudflare Pages and Hugging Face questions, filled in with the
// student's own word / code / operation.
export const JS_EXPRESSIONS = {
  sum: 'n.reduce((a, b) => a + b, 0)',
  max: 'Math.max(...n)',
  min: 'Math.min(...n)',
  range: 'Math.max(...n) - Math.min(...n)',
  mean: 'n.reduce((a, b) => a + b, 0) / n.length',
  count_even: 'n.filter((x) => x % 2 === 0).length',
  sum_of_squares: 'n.reduce((a, b) => a + b * b, 0)',
};

export const PY_EXPRESSIONS = {
  sum: 'sum(n)',
  max: 'max(n)',
  min: 'min(n)',
  range: 'max(n) - min(n)',
  mean: 'sum(n) / len(n)',
  count_even: 'sum(1 for x in n if x % 2 == 0)',
  sum_of_squares: 'sum(x * x for x in n)',
};

const assertSafe = (value, pattern, what) => {
  if (!pattern.test(value)) throw new Error(`Unexpected ${what}: ${value}`);
  return value;
};

export function workerName(word) {
  return `${assertSafe(word, /^[a-z]+-[a-z0-9]{4}$/, 'word')}-api`;
}

export function workerJs({ code, op }) {
  assertSafe(code, /^TDS-[0-9A-F]{6}$/, 'code');
  const expression = JS_EXPRESSIONS[op];
  if (!expression) throw new Error(`Unknown operation: ${op}`);
  return `// Cloudflare Worker: GET /?nums=4,9,15,2  ->  {"code":"${code}","${op}":<whole number>}
const CODE = "${code}";

const HEADERS = {
  "content-type": "application/json; charset=utf-8",
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET, OPTIONS",
  "access-control-allow-headers": "*",
};

export default {
  async fetch(request) {
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: HEADERS });

    const url = new URL(request.url);
    const n = (url.searchParams.get("nums") || "")
      .split(",")
      .map((part) => part.trim())
      .filter((part) => part !== "")
      .map(Number)
      .filter(Number.isFinite);

    // "/" with no numbers still replies with 200 so the grader can see the Worker is alive.
    const body = { code: CODE };
    if (n.length > 0) body.${op} = Math.floor(${expression});

    return new Response(JSON.stringify(body), { status: 200, headers: HEADERS });
  },
};
`;
}

export function workerToml(word) {
  return `name = "${workerName(word)}"
main = "worker.js"
compatibility_date = "2026-01-01"
`;
}

export function pagesHtml({ code, title = 'My page', heading = 'Hello from Cloudflare Pages' }) {
  assertSafe(code, /^TDS[PH]-[0-9A-F]{6}$/, 'code');
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="tds-code" content="${code}">
  <title>${title}</title>
</head>
<body>
  <h1>${heading}</h1>
</body>
</html>
`;
}

export function hfStaticHtml({ code }) {
  assertSafe(code, /^TDSH-[0-9A-F]{6}$/, 'code');
  return pagesHtml({ code, title: 'My Space', heading: 'Hello from Hugging Face Spaces' });
}

export function hfAppPy({ code, op }) {
  assertSafe(code, /^TDSH-[0-9A-F]{6}$/, 'code');
  const expression = PY_EXPRESSIONS[op];
  if (!expression) throw new Error(`Unknown operation: ${op}`);
  return `import math

import gradio as gr


def parse(text: str):
    values = []
    for part in str(text).split(","):
        part = part.strip()
        if not part:
            continue
        number = float(part)
        values.append(int(number) if number.is_integer() else number)
    return values


def calc(nums: str) -> dict:
    n = parse(nums)
    result = {"code": "${code}"}
    if n:
        result["${op}"] = math.floor(${expression})
    return result


gr.Interface(fn=calc, inputs="text", outputs="json", api_name="calc").launch()
`;
}
