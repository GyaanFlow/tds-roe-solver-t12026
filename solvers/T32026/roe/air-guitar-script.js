// Console script for the Air Guitar game page (https://tds-network-games.sanand.workers.dev/realtime/air-guitar/).
// The ROE rules allow code and automation. It plays one keyboard-mode round: it reads the seed from the game's own start
// request, takes the song clock from the first scheduled sound, and presses D F J K on the game's own note times.
// The text below is shown in the guide with a Copy button, so it must not contain backticks.
export const AIR_GUITAR_SCRIPT = String.raw`(async () => {
  const say = (text) => console.log("[air guitar] " + text);
  if (!location.pathname.startsWith("/realtime/air-guitar")) return say("Open the Air Guitar page first (from Open Air Guitar on the exam page), then paste this again.");
  if (window.__airGuitarRunning) return say("Already running. Wait for this round to end, or reload the page.");
  const radio = document.querySelector("input[name=mode][value=keys]");
  const playButton = document.getElementById("play");
  const setup = document.getElementById("setup");
  if (!radio || !playButton || !playButton.onclick || !setup || setup.hidden) return say("The Play button is not ready. Wait until the page has signed you in, then paste this again.");
  window.__airGuitarRunning = true;

  const originalFetch = window.fetch;
  const sourceProto = window.AudioScheduledSourceNode.prototype;
  const originalStart = sourceProto.start;
  let seed = null;
  let timer = null;
  const restore = () => {
    window.fetch = originalFetch;
    sourceProto.start = originalStart;
    clearTimeout(timer);
    window.__airGuitarRunning = false;
  };

  try {
    const { guitarChart } = await import("/realtime/fun/chart.js");
    window.fetch = async function (...args) {
      const response = await originalFetch.apply(this, args);
      if (String((args[0] && args[0].url) || args[0]).includes("air-guitar/start")) {
        try {
          const data = await response.clone().json();
          if (response.ok && data.seed !== undefined) seed = data.seed;
          else { say("The game refused to start: " + (data.message || data.error || response.status)); restore(); }
        } catch (error) { say("Could not read the start reply. Reload and try again."); restore(); }
      }
      return response;
    };

    const keys = ["d", "f", "j", "k"];
    const run = (context, startTime) => {
      const notes = guitarChart(seed).notes;
      const songMs = () => (context.currentTime - startTime) * 1000 - (context.outputLatency || context.baseLatency || 0) * 1000;
      let next = 0;
      let warned = false;
      say("Playing " + notes.length + " notes. Keep this tab open and in front until the result shows.");
      const tick = () => {
        if (document.getElementById("game").hidden) { restore(); return say("The round ended early. Paste the script again to retry."); }
        const now = songMs();
        if (document.hidden && !warned) { warned = true; say("Come back to this tab now: notes are missed while it is hidden."); }
        while (next < notes.length && now >= notes[next].t - 4) {
          const note = notes[next++];
          if (now - note.t > 100) continue;
          const key = keys[note.lane];
          window.dispatchEvent(new KeyboardEvent("keydown", { key, code: "Key" + key.toUpperCase(), bubbles: true, cancelable: true }));
        }
        if (next < notes.length) timer = setTimeout(tick, 2);
        else { restore(); say("All notes pressed. Wait for the result, then on the exam page: Get my result, Check, Save."); }
      };
      tick();
    };

    sourceProto.start = function (when = 0, ...rest) {
      const result = originalStart.call(this, when, ...rest);
      if (seed !== null && when - this.context.currentTime > 2.5) {
        sourceProto.start = originalStart;
        const context = this.context;
        setTimeout(() => run(context, when), 0);
      }
      return result;
    };

    radio.checked = true;
    playButton.click();
    say("Starting. The song begins after a 3 second countdown.");
    setTimeout(() => { if (window.__airGuitarRunning && seed === null) { restore(); say("The round did not start. Check the message on the page, reload and try again."); } }, 15000);
  } catch (error) {
    restore();
    say("Could not run: " + error.message);
  }
})();`;
