import type { ProjectPage } from "./types";

// Page text for /work/<slug>. A project with no entry here gets no page and no sitemap line.
// Facts come from the project repos, this site and the résumé. Nothing planned or unbuilt goes in.
export const projectPages: Record<string, ProjectPage> = {
  "pit-wall": {
    title: "Karthik's Pit Wall: F1 Standings Dashboard",
    description:
      "An unofficial Formula 1 dashboard with live standings, constructor progress and a title-fight calculator. Karthik Bachu's version, based on Anirudh Goel's original.",
    answer:
      "Karthik's Pit Wall is an unofficial Formula 1 dashboard with live standings, constructor progress and the math on who can still win the title. It is my version of a dashboard first made by Anirudh Goel.",
    qa: [
      {
        q: "What came from the original, and what did I add?",
        a: "The race countdown, standings, calendar and ticker were my starting point. I added the title-fight math, a Strategy Room for tyres and race analysis, a team picker with its own garage page, and the scroll motion.",
      },
      {
        q: "How does it work out who can still win the title?",
        a: "It counts the points left: 25 for each Grand Prix still to run, plus 8 for each Sprint. If the leader's gap is bigger than that, the title is settled.",
      },
      {
        q: "Where does the data come from?",
        a: "Standings, results and the calendar come from the community Jolpica/Ergast API. Tyre, pit stop and session data come from OpenF1, and weather comes from Open-Meteo.",
      },
    ],
    credit: "Based on the original Pit Wall by Anirudh Goel.",
    note: "This website is unofficial and is not associated in any way with the Formula 1 companies.",
    updated: "2026-12-30",
  },
  "ultron-orb-ui": {
    title: "Hand-Tracked 3D Globe with MediaPipe",
    description:
      "A 3D globe you steer with your hands through a webcam. It extends an open-source Three.js and MediaPipe project with a rewritten gesture pipeline.",
    answer:
      "Ultron Orb UI is a 3D Earth globe you steer with your hands through a webcam: pinch to spin it, use two hands to zoom.",
    qa: [
      {
        q: "What was already there, and what did I add?",
        a: "The hand-tracking interface was an open-source Three.js and MediaPipe project. I added the interactive globe, a HUD dashboard, a spatial sound engine and live weather.",
      },
      {
        q: "Why rewrite the gesture pipeline?",
        a: "Gesture input fails the first time it lags. I rewrote the tracking so pinch-to-spin and two-hand zoom are more reliable.",
      },
    ],
    credit: "Extends an open-source hand-tracking interface.",
    updated: "2026-12-30",
  },
  "sdxl-studio": {
    title: "SDXL Image Studio in Flask and PyTorch",
    description:
      "A browser studio for Stable Diffusion XL, co-built in Flask and PyTorch, with text-to-image, image-to-image and 4x upscaling on your own machine.",
    answer:
      "SDXL Image Studio is a small web app that runs Stable Diffusion XL on your own machine, with text-to-image, image-to-image and 4x upscaling.",
    qa: [
      {
        q: "What do you need to run it?",
        a: "Python 3.10 or newer and about 15 GB of disk space for the models. An NVIDIA GPU or Apple Silicon is recommended. It also runs on a CPU, only slowly.",
      },
      {
        q: "Can it run offline?",
        a: "Yes. A script downloads the models first, and after that the app can load them from local folders without the network.",
      },
      {
        q: "How is it put together?",
        a: "Inference is the slow part, so the web layer stays thin. Flask serves the pages, PyTorch does the work, and the upscaler runs as its own pass.",
      },
    ],
    credit: "Co-built as a capstone project.",
    updated: "2026-12-30",
  },
  "encrypted-chat": {
    title: "Encrypted Java Chat over TCP Sockets",
    description:
      "A multi-client Java chat built on raw TCP sockets and threads, with AES on the text of every message, and a plain account of what that does not protect.",
    answer:
      "This is a multi-client chat in plain Java, built on raw TCP sockets and threads, with the text of every message encrypted with AES before it is sent.",
    qa: [
      {
        q: "How does the server handle many people at once?",
        a: "Each connection gets its own handler, run from a thread pool. The server keeps a shared map of who is online and uses it for both group and direct messages.",
      },
      {
        q: "What does the encryption protect?",
        a: "The text of a message while it crosses the network. It is not end-to-end: the server holds the same key and can read messages, and usernames travel unencrypted.",
      },
      {
        q: "What would a safer version change?",
        a: "Three things: a separate key agreed for each conversation in place of one shared key, AES-GCM in place of ECB mode so that patterns and tampering don't slip through, and no message text in the server's log.",
      },
    ],
    updated: "2026-12-30",
  },
  "kop-end": {
    title: "The Kop End: Liverpool Fan Dashboard",
    description:
      "An unofficial Liverpool dashboard with the next match, form, table, fixtures, a tactics board and a run-in simulator, on live football data.",
    answer:
      "The Kop End is an unofficial Liverpool dashboard with the next match, form, table, fixtures, squad, a tactics board and a run-in simulator, all on live data.",
    qa: [
      {
        q: "What does the run-in simulator do?",
        a: "You pick a win, draw or loss for each league match Liverpool have left. It adds the points, sorts the table again and shows how many more are needed to pass the team above. Other teams keep the points they have now.",
      },
      {
        q: "How does it stay inside the data provider's limits?",
        a: "The browser never calls the provider directly. A small server route hides the key, allows only the four requests the site needs, and keeps match data for five minutes.",
      },
      {
        q: "Where does the data come from?",
        a: "Matches, the table and the squad come from football-data.org. News comes from BBC Sport.",
      },
    ],
    credit: "Inspired by Karthik's Pit Wall, which is based on Anirudh Goel's original.",
    note: "An unofficial fan project. Not affiliated with or endorsed by any club or league.",
    updated: "2026-12-30",
  },
};
