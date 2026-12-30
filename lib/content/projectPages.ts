import type { ProjectPage } from "./types";

// Page text for /work/<slug>. A project with no entry here gets no page and no sitemap line.
// Facts come from the project repos, this site and the résumé. Nothing planned or unbuilt goes in.
export const projectPages: Record<string, ProjectPage> = {
  "pit-wall": {
    title: "Karthik's Pit Wall: F1 Standings Dashboard",
    description:
      "An unofficial Formula 1 dashboard with live standings and a title-fight calculator. Karthik Bachu's version, based on Anirudh Goel's original.",
    answer:
      "Karthik's Pit Wall is an unofficial Formula 1 dashboard with live standings, constructor progress and the math on who can still win the title. It is my version of a dashboard first made by Anirudh Goel.",
    qa: [
      {
        q: "Is this an original project?",
        a: "Not from scratch. It started from Anirudh Goel's Pit Wall dashboard, and this is my own version of it.",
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
        a: "The hand-tracking interface was Sagar Tamang's open-source ULTRON Orb UI, built with Three.js and MediaPipe. I added the interactive globe, a HUD dashboard, a spatial sound engine and live weather.",
      },
      {
        q: "Why rewrite the gesture pipeline?",
        a: "Gesture input fails the first time it lags. I rewrote the tracking so pinch-to-spin and two-hand zoom are more reliable.",
      },
    ],
    credit: "Extends the open-source ULTRON Orb UI by Sagar Tamang.",
    creditHref: "https://sagartamang.com/projects/ultron",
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
    credit: "Co-built as a team capstone with Qasim-1478 and DineshRangu.",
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
  "body-atlas": {
    title: "Body Atlas: Your Lab Report on a 3D Body",
    description:
      "Open a lab report and see each result on a 3D body, with 93 common tests explained in plain English. Reports are read on your device, and it works offline.",
    answer:
      "Body Atlas turns a lab report into a guided 3D tour of the body. Open a PDF, scan or photo and it shows each result beside the lab's range, explained in plain English.",
    qa: [
      {
        q: "Does the report leave your device?",
        a: "No. Reading, checking and viewing all happen on your own device. The app is one HTML file, and it carries a rule that makes the browser block all network connections.",
      },
      {
        q: "How does it read a scan or a photo?",
        a: "PDF.js reads PDFs that contain text, and Tesseract.js reads text from pictures. Pictures can be misread, so each value is shown beside its line in the report, and you tick it before it is added.",
      },
      {
        q: "What does it explain?",
        a: "93 common blood and urine tests, each with its sources. It can also compare reports from different dates and print a one-page summary with your questions for a doctor.",
      },
    ],
    note: "Not medical advice. The anatomy is illustrative, and the explanations haven't been reviewed by a clinician.",
    updated: "2026-12-30",
  },
  "zod-task-factory": {
    title: "Zod Task Factory: Agents That Build Features",
    description:
      "A Python pipeline where one coding agent writes tests, a second builds the feature for Zod, and anything that still fails after two repair rounds is dropped.",
    answer:
      "Zod Task Factory is a Python pipeline that gets coding agents to add new features to Zod, a popular TypeScript library, and keeps only the ones that pass every check.",
    qa: [
      {
        q: "How does it know a feature works?",
        a: "One agent writes the tests, and they must fail on plain Zod first. A second agent writes the feature. The pipeline then runs those tests and Zod's full test suite itself, and allows up to two repair rounds.",
      },
      {
        q: "Which features made it through?",
        a: "Five generated ones: a semver string format, requireOneOf for objects, maxDecimals and clamp for numbers, and oneOrMany, which accepts one value or a list and always returns a list.",
      },
      {
        q: "What did it reject?",
        a: "Two ideas, maxIssues and redact. Both add code that every Zod bundle includes, and both stayed over Zod's size limits after repairs. Redact missed by only 2 to 3 bytes.",
      },
    ],
    credit: "Built with Dheeraj Kumar and Karthik Vallala for a hackathon in December 2026. I wrote the pipeline.",
    updated: "2026-12-30",
  },
};
