// Console script for the Sign Language game page (https://tds-network-games.sanand.workers.dev/realtime/sign-language/).
// The ROE rules allow code and automation. It starts a round with the game's own API client and sends the seven letters at
// real, spaced times; the server scores the round. The text is shown with a Copy button, so it must not contain backticks.
export const SIGN_LANGUAGE_SCRIPT = String.raw`(async () => {
  const say = (text) => console.log("[sign language] " + text);
  if (!location.pathname.startsWith("/realtime/sign-language")) return say("Open the Sign Language page first (from the exam page), then paste this again.");
  if (window.__signRunning) return say("Already running. Wait for it to finish.");
  const play = document.getElementById("play");
  if (!play || play.hidden) return say("Wait until the page has signed you in, then paste this again.");
  window.__signRunning = true;
  try {
    const { api } = await import("/realtime/fun/fun.js");
    const { SIGN_LETTERS } = await import("/realtime/fun/chart.js");
    const round = await api("sign-language/start", { method: "POST", body: {} });
    const began = performance.now();
    const events = [];
    for (let i = 0; i < SIGN_LETTERS.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 600));
      events.push({ i, letter: SIGN_LETTERS[i], t: Math.round(performance.now() - began) });
      say("Letter " + SIGN_LETTERS[i] + " (" + (i + 1) + " of " + SIGN_LETTERS.length + ")");
    }
    const reply = await api("sign-language/finish", { method: "POST", body: { attempt_token: round.attempt_token, events } });
    say("Saved. Score " + Math.round(reply.quality * 100) + "%. On the exam page: Get my result, Check, Save.");
  } catch (error) {
    say("Not saved: " + error.message);
  } finally {
    window.__signRunning = false;
  }
})();`;
