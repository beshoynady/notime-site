#!/usr/bin/env node
/**
 * check-fit: every picture can be seen whole, and every section is one screen high (owner, 2026-12-22).
 *
 * For each page, locale and screen it scrolls through the page and lists:
 *   - each picture (a photo, a video or a drawn frame, with its caption) that is never fully visible
 *     at any scroll position, under the header where it shows and above the phone bottom bar
 *     (and, as a note, each one seen whole only while the header is away);
 *   - each section taller than the screen (the first one counts the header above it), and each one
 *     shorter than the screen, for the report to explain;
 *   - each drawing marked `data-fit-clear` (the markets map's sheet) that meets a heading or a
 *     paragraph of its section (D306).
 * It exits with 1 when a picture fails or a drawing meets text, so later pages can run it too.
 *
 *   npm run build && npm start            (or npm run dev)
 *   node scripts/check-fit.mjs [--base=http://localhost:3000] [--pages=/,/about] [--locales=en,ar]
 *                              [--sizes=1366x641,390x664] [--json]
 *
 * It drives the Google Chrome already on the machine over the DevTools protocol with Node's own
 * WebSocket (Node 22+), so it adds no dependency. Set CHROME_PATH if Chrome lives elsewhere.
 */
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const PAGES = [
  "/",
  "/about",
  "/contact",
  "/work",
  "/services/events-hospitality",
  "/services/marketing-brand",
  "/services/software-digital",
  "/services/creative-production",
  "/services/pr-influencers",
  "/services/production-print-gifts",
];
const SIZES = ["1280x600", "1366x641", "1440x900", "1536x730", "1920x950", "2560x1300", "1024x768", "768x1024", "390x664", "360x560"];

/** Reads `--name=value` arguments, with defaults. */
function readArgs() {
  const args = Object.fromEntries(process.argv.slice(2).map((a) => a.replace(/^--/, "").split("=")));
  const list = (value, fallback) => (value ? value.split(",") : fallback);
  return {
    base: args.base ?? "http://localhost:3000",
    pages: list(args.pages, PAGES),
    locales: list(args.locales, ["en", "ar"]),
    sizes: list(args.sizes, SIZES).map((s) => s.split("x").map(Number)),
    json: "json" in args,
  };
}

/** Finds Chrome: CHROME_PATH, then the usual places on Windows, macOS and Linux. */
function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
  ];
  const found = candidates.find((path) => path && existsSync(path));
  if (!found) throw new Error("Chrome not found: set CHROME_PATH.");
  return found;
}

/** Starts headless Chrome and resolves with its DevTools WebSocket URL. */
function launchChrome(profile) {
  const chrome = spawn(findChrome(), [
    "--headless=new",
    "--remote-debugging-port=0",
    `--user-data-dir=${profile}`,
    "--no-first-run",
    "--hide-scrollbars",
    "--mute-audio",
    "about:blank",
  ]);
  const url = new Promise((resolve, reject) => {
    let log = "";
    chrome.stderr.on("data", (chunk) => {
      log += chunk;
      const match = /DevTools listening on (ws:\/\/\S+)/.exec(log);
      if (match) resolve(match[1]);
    });
    chrome.on("exit", () => reject(new Error(`Chrome exited:\n${log}`)));
  });
  return { chrome, url };
}

/** A small DevTools protocol client: `send` a command (to a page session) and wait for events. */
async function connect(url) {
  const ws = new WebSocket(url);
  await new Promise((resolve, reject) => {
    ws.onopen = resolve;
    ws.onerror = reject;
  });
  let nextId = 0;
  const pending = new Map();
  const waiters = [];
  ws.onmessage = ({ data }) => {
    const msg = JSON.parse(data);
    if (msg.id !== undefined) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message));
      else resolve(msg.result);
      return;
    }
    for (const w of [...waiters]) {
      if (w.method === msg.method && w.sessionId === msg.sessionId) {
        waiters.splice(waiters.indexOf(w), 1);
        w.resolve(msg.params);
      }
    }
  };
  return {
    send: (method, params = {}, sessionId) =>
      new Promise((resolve, reject) => {
        const id = ++nextId;
        pending.set(id, { resolve, reject });
        ws.send(JSON.stringify({ id, method, params, sessionId }));
      }),
    once: (method, sessionId) => new Promise((resolve) => waiters.push({ method, sessionId, resolve })),
    close: () => ws.close(),
  };
}

/**
 * Runs in the page: scrolls through it and measures. Kept self-contained, since it is sent as text.
 * A picture's box is its drawn frame (`[role=img]`), a box marked `data-fit-box` (a hero film,
 * whose layers may be larger than the film they move in) or its <figure> (so the caption counts), else the image or
 * video itself. Pictures under 48px and anything outside <main> are left out.
 */
async function measureInPage() {
  const frame = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const vh = window.innerHeight;
  const header = document.querySelector("body header");
  const headerH = header ? Math.round(header.getBoundingClientRect().bottom) : 0;
  // The fixed bar at the bottom of phone screens, if there is one.
  const bottomBar = [...document.elementsFromPoint(window.innerWidth / 2, vh - 2)].find((el) => !el.closest("main") && getComputedStyle(el).position === "fixed");
  const bottomH = bottomBar ? Math.round(vh - bottomBar.getBoundingClientRect().top) : 0;
  // The room left under the header where it shows: it hides on the way down and comes back on the
  // way up, so a picture counts as seen whole where it fits with the header in its state there.
  const room = vh - headerH - bottomH;
  const headerBottom = (y) => (!header || header.hasAttribute("data-hidden") ? 0 : headerH - Math.min(y, Math.max(0, -header.offsetTop)));

  const describe = (el) => {
    const media = el.matches("img, video") ? el : el.querySelector("img, video");
    const src = media?.currentSrc || media?.getAttribute("src") || "";
    const name = decodeURIComponent(src).replace(/.*\/|[?&].*$/g, "") || el.getAttribute("aria-label")?.slice(0, 40) || "";
    const section = el.closest("section");
    return `${el.tagName.toLowerCase()}${el.classList.length ? "." + [...el.classList].slice(0, 2).join(".") : ""} ${name} (in ${section?.id || section?.className.split(" ")[0] || "main"})`;
  };
  const boxes = new Set();
  // SVG images are drawings used as texture (contour lines, dunes), not pictures, and a backdrop
  // (`data-backdrop`, the Home hero's desert) is the ground the page is drawn on: both are left out.
  for (const el of document.querySelectorAll("main img:not([src$='.svg']), main video, main [role='img']")) {
    if (el.closest("[data-backdrop]")) continue;
    const box = el.closest("[role='img'], [data-fit-box]") ?? el.closest("figure") ?? el;
    if (box.offsetWidth >= 48 && box.offsetHeight >= 48) boxes.add(box);
  }
  const pictures = [...boxes].map((el) => ({ el, seen: false, height: Infinity, underHeader: false }));

  const max = document.documentElement.scrollHeight - vh;
  const step = Math.max(40, Math.round(vh / 6));
  /** Scrolls to `y` and marks the pictures seen whole there. A jump comes from a step above first, as a
   *  visitor reading on would, so the header has hidden; the sweep down already does. */
  const look = async (y, jump = false) => {
    if (jump) {
      window.scrollTo(0, Math.max(0, y - step));
      await frame();
    }
    window.scrollTo(0, y);
    await frame();
    await wait(60);
    const topClear = headerBottom(y);
    for (const p of pictures) {
      const r = p.el.getBoundingClientRect();
      if (r.height < 1 || r.bottom < 0 || r.top > vh) continue;
      const style = getComputedStyle(p.el);
      if (style.visibility === "hidden" || style.display === "none") continue;
      // Its smallest on-screen height: scroll effects may grow a picture as it leaves.
      p.height = Math.min(p.height, Math.round(r.height));
      if (r.top >= topClear - 1 && r.bottom <= vh - bottomH + 1) {
        p.seen = true;
        if (topClear > 0) p.underHeader = true;
      }
    }
  };
  for (let y = 0; ; y = Math.min(max, y + step)) {
    await look(y);
    if (y >= max) break;
  }
  // The steps can miss a picture that only just fits: try its top at the screen's top, then under the header.
  for (const p of pictures.filter((p) => !p.seen)) {
    const top = p.el.getBoundingClientRect().top + window.scrollY;
    await look(Math.max(0, Math.min(max, Math.round(top))), true);
    if (!p.seen) await look(Math.max(0, Math.min(max, Math.round(top - headerH))), true);
  }
  window.scrollTo(0, 0);

  // Drawings that must leave the text beside them clear, checked where the page rests at the top.
  const meets = [];
  for (const el of document.querySelectorAll("main [data-fit-clear]")) {
    const r = el.getBoundingClientRect();
    const section = el.closest("section") ?? document.querySelector("main");
    for (const text of section.querySelectorAll("h1, h2, h3, p")) {
      if (el.contains(text)) continue;
      const t = text.getBoundingClientRect();
      if (t.width && r.left < t.right - 1 && t.left < r.right - 1 && r.top < t.bottom - 1 && t.top < r.bottom - 1)
        meets.push(`${describe(el)} meets "${text.textContent.trim().slice(0, 30)}"`);
    }
  }
  const unique = (list) => [...new Map(list.map((p) => [describe(p.el), { what: describe(p.el), height: p.height }])).values()];
  const sections = [...document.querySelectorAll("main section")].filter((s) => !s.parentElement.closest("main section"));
  return {
    vh,
    room,
    pictures: unique(pictures.filter((p) => !p.seen && p.height < Infinity)),
    meets,
    // Seen whole only while the header is away: taller than the room under the header.
    notes: unique(pictures.filter((p) => p.seen && !p.underHeader && p.height > room)),
    sections: sections.map((s, i) => {
      const height = Math.round(s.getBoundingClientRect().height) + (i === 0 ? headerH : 0);
      return { what: s.id || s.getAttribute("aria-labelledby") || s.className.split(" ")[0], height };
    }),
  };
}

async function main() {
  const opts = readArgs();
  const profile = mkdtempSync(join(tmpdir(), "check-fit-"));
  const { chrome, url } = launchChrome(profile);
  const cdp = await connect(await url);
  const { targetId } = await cdp.send("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await cdp.send("Target.attachToTarget", { targetId, flatten: true });
  const page = (method, params) => cdp.send(method, params, sessionId);
  await page("Page.enable");

  const results = [];
  let failed = 0;
  let crowded = 0;
  for (const [width, height] of opts.sizes) {
    const phone = width < 1024;
    await page("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: phone });
    await page("Emulation.setTouchEmulationEnabled", { enabled: phone });
    for (const locale of opts.locales) {
      for (const path of opts.pages) {
        const loaded = cdp.once("Page.loadEventFired", sessionId);
        await page("Page.navigate", { url: `${opts.base}/${locale}${path === "/" ? "" : path}` });
        await loaded;
        await new Promise((r) => setTimeout(r, 1500));
        const { result, exceptionDetails } = await page("Runtime.evaluate", { expression: `(${measureInPage})()`, awaitPromise: true, returnByValue: true });
        if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
        const m = result.value;
        const tall = m.sections.filter((s) => s.height > m.vh + 1);
        const short = m.sections.filter((s) => s.height < m.vh - 1);
        failed += m.pictures.length;
        crowded += m.meets.length;
        results.push({ size: `${width}x${height}`, locale, path, ...m, tall, short });
        if (opts.json) continue;
        const where = `${width}x${height} ${locale} ${path}`;
        if (!m.pictures.length && !tall.length && !m.meets.length) console.log(`ok    ${where}`);
        for (const text of m.meets) console.log(`MEETS ${where}: ${text}`);
        for (const p of m.pictures) console.log(`PIC   ${where}: ${p.what} is ${p.height}px, room ${m.room}px`);
        for (const s of tall) console.log(`TALL  ${where}: section ${s.what} is ${s.height}px, screen ${m.vh}px`);
        for (const p of m.notes) console.log(`note  ${where}: ${p.what} is ${p.height}px, whole only while the header is away`);
      }
    }
  }
  if (opts.json) console.log(JSON.stringify(results, null, 1));
  else {
    console.log(failed ? `\n${failed} picture(s) can't be seen whole.` : "\nEvery picture can be seen whole.");
    if (crowded) console.log(`${crowded} drawing(s) meet text beside them.`);
  }

  const exited = new Promise((resolve) => chrome.once("exit", resolve));
  await cdp.send("Browser.close").catch(() => chrome.kill());
  cdp.close();
  await exited;
  rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  process.exitCode = failed || crowded ? 1 : 0;
}

main().catch((error) => {
  console.error(error);
  process.exit(2);
});
