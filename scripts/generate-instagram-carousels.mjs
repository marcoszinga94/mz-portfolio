import { spawn, spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

/**
 * Genera carruseles educativos de Instagram con la identidad del sitio.
 *
 * Salida:
 *   public/Images/Instagram/carruseles/<id>/01-portada.jpg ... NN-cierre.jpg
 *   public/Images/Instagram/carruseles/<id>/caption.txt
 *
 * El contenido vive en `src/data/carousels.ts`.
 *
 * Uso:
 *   npm run generate-carousels
 */

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "public/Images/Instagram/carruseles");
const DEBUG_PORT = Number(process.env.CHROME_PORT || 9356);
const HANDLE = "@marcosfzinga";
const SITE = "marcoszingaretti.com.ar";

const carousels = (await import("../src/data/carousels.ts")).default;
const ph = JSON.parse(
  readFileSync(path.join(ROOT, "node_modules/@iconify-json/ph/icons.json"), "utf8"),
);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const readB64 = (rel) => readFileSync(path.join(ROOT, rel)).toString("base64");

const fontB64 = readB64(
  "node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
);
const selfieB64 = readB64("src/assets/selfie.webp");

function icon(name, size, color) {
  const def = name && ph.icons[name];
  if (!def) return "";
  const w = def.width || ph.width || 256;
  const h = def.height || ph.height || 256;
  return `<svg viewBox="0 0 ${w} ${h}" width="${size}" height="${size}" fill="${color}" xmlns="http://www.w3.org/2000/svg">${def.body}</svg>`;
}

const pad = (n) => String(n).padStart(2, "0");

/* Escala tipográfica según el largo del texto, para que ninguna placa desborde */
const h1Size = (t) => (t.length > 38 ? 74 : t.length > 28 ? 82 : 92);
const h2Size = (t) => (t.length > 46 ? 54 : t.length > 34 ? 60 : 66);

/* Textura de puntos plana, sin degradados (coherente con el sistema de diseño) */
const DOTS = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='26' height='26'%3E%3Ccircle cx='2' cy='2' r='1.5' fill='%232d2d2d'/%3E%3C/svg%3E")`;

const CSS = `
  * { margin:0; padding:0; box-sizing:border-box; }
  @font-face { font-family:"Manrope"; src:url(data:font/woff2;base64,${fontB64}) format("woff2"); font-weight:200 800; font-style:normal; font-display:block; }
  html, body { background:#000; }
  body { font-family:"Manrope", system-ui, sans-serif; color:#ededed; -webkit-font-smoothing:antialiased; text-rendering:optimizeLegibility; }
  .canvas { position:relative; width:1080px; height:1350px; overflow:hidden; background:#000; }
  .bar { position:absolute; top:0; left:0; right:0; height:6px; background:#1f1f1f; z-index:3; }
  .bar i { display:block; height:100%; background:#ff3b3b; }
  .slide { position:absolute; inset:0; padding:88px 74px 64px; display:flex; flex-direction:column; gap:24px; overflow:hidden; }
  .top { width:100%; display:flex; align-items:center; justify-content:space-between; gap:24px; }
  .eyebrow { display:inline-flex; align-items:center; gap:14px; font-size:25px; font-weight:700; letter-spacing:3px; text-transform:uppercase; color:#ff3b3b; white-space:nowrap; }
  .eyebrow .dot { width:12px; height:12px; border-radius:9999px; background:#ff3b3b; flex-shrink:0; }
  .count { font-size:25px; font-weight:600; color:rgba(237,237,237,.38); letter-spacing:1px; font-variant-numeric:tabular-nums; white-space:nowrap; }
  .panel { position:relative; flex:1 1 auto; min-height:0; overflow:hidden; background:#181818; border:1px solid #313131; border-radius:36px; padding:58px 54px; display:flex; flex-direction:column; justify-content:center; gap:32px; }
  .panel.tight { padding:50px 48px; gap:26px; }
  .tex { position:absolute; inset:0; background-image:${DOTS}; background-size:26px 26px; opacity:.85; }
  .ring { position:absolute; border-radius:9999px; border:2px solid #262626; }
  .r1 { width:600px; height:600px; right:-200px; bottom:-240px; border-color:#2a2a2a; }
  .r2 { width:360px; height:360px; right:-90px; bottom:-120px; border-color:#353535; }
  .r3 { width:186px; height:186px; right:30px; bottom:-6px; border-color:#ff3b3b; opacity:.6; }
  .panel > *:not(.tex):not(.ring) { position:relative; z-index:1; }
  .grad { background:linear-gradient(95deg,#ffffff,#9b9b9b); -webkit-background-clip:text; background-clip:text; color:transparent; }
  h1 { font-weight:800; line-height:1.03; letter-spacing:-.035em; }
  h2 { font-weight:800; line-height:1.08; letter-spacing:-.03em; }
  .lead { font-size:35px; line-height:1.45; color:rgba(237,237,237,.68); }
  .body { font-size:36px; line-height:1.45; color:rgba(237,237,237,.76); }
  .grow { flex:1 1 auto; }
  .ib { width:142px; height:142px; border-radius:38px; background:#1f1f1f; border:1px solid #313131; display:grid; place-items:center; flex-shrink:0; }
  .nota { display:flex; gap:22px; align-items:center; background:#1f1f1f; border:1px solid #313131; border-radius:26px; padding:28px 32px; }
  .nota .ib { width:66px; height:66px; border-radius:18px; }
  .nota p { font-size:28px; line-height:1.4; color:rgba(237,237,237,.82); }
  .cards { display:flex; flex-direction:column; gap:18px; flex:1 1 auto; min-height:0; }
  .card { flex:1 1 0; min-height:0; display:flex; gap:26px; align-items:center; background:#1f1f1f; border:1px solid #313131; border-radius:26px; padding:30px 34px; }
  .card .ib { width:92px; height:92px; border-radius:26px; }
  .card h3 { font-size:35px; font-weight:700; line-height:1.2; }
  .card p { font-size:28px; line-height:1.38; color:rgba(237,237,237,.66); margin-top:8px; }
  .dato { display:flex; flex-direction:column; gap:16px; }
  .valor { font-size:186px; font-weight:800; color:#ff3b3b; letter-spacing:-.045em; line-height:1; }
  .etiqueta { font-size:46px; font-weight:700; color:rgba(237,237,237,.9); }
  .who { display:flex; align-items:center; gap:26px; }
  .avatar { width:128px; height:128px; border-radius:9999px; overflow:hidden; border:5px solid #ff3b3b; flex-shrink:0; }
  .avatar img { width:100%; height:100%; object-fit:cover; filter:saturate(.92) brightness(.98); }
  .who strong { display:block; font-size:33px; font-weight:700; }
  .who span { display:block; font-size:26px; color:rgba(237,237,237,.55); margin-top:6px; }
  .swipe { display:flex; align-items:center; justify-content:center; gap:14px; font-size:27px; font-weight:700; color:#ff3b3b; }
  .pill { display:inline-flex; align-items:center; gap:16px; background:#ff3b3b; color:#fff; font-size:34px; font-weight:700; border-radius:9999px; padding:28px 48px; }
  .foot { width:100%; display:flex; align-items:center; justify-content:space-between; font-size:24px; font-weight:600; color:rgba(237,237,237,.36); letter-spacing:.5px; }
`;

const canvas = (inner, progress) =>
  `<!doctype html><html lang="es"><head><meta charset="utf-8" /><style>${CSS}</style></head><body><div class="canvas"><div class="bar"><i style="width:${progress}%"></i></div>${inner}</div></body></html>`;

const top = (c, n, total) =>
  `<div class="top"><div class="eyebrow"><span class="dot"></span>${c.categoria}</div><div class="count">${pad(n)} / ${pad(total)}</div></div>`;

const foot = () => `<div class="foot"><span>${HANDLE}</span><span>${SITE}</span></div>`;

const notaBox = (txt) =>
  `<div class="nota"><div class="ib">${icon("lightning", 34, "#ff3b3b")}</div><p>${txt}</p></div>`;

/* Panel que ocupa el centro de la placa: marco, textura de puntos y anillos */
const DECO = `<div class="tex"></div><div class="ring r1"></div><div class="ring r2"></div><div class="ring r3"></div>`;
const panel = (inner, extra = "") =>
  `<div class="panel${extra ? ` ${extra}` : ""}">${DECO}${inner}</div>`;

/* ----------------------------- Tipos de placa ----------------------------- */

function cover(c, total, n) {
  return canvas(
    `<div class="slide">
      ${top(c, n, total)}
      ${panel(
        `<h1 class="grad" style="font-size:${h1Size(c.titulo)}px">${c.titulo}</h1>
        <p class="lead">${c.subtitulo}</p>
        <div class="grow"></div>
        <div class="who">
          <div class="avatar"><img src="data:image/webp;base64,${selfieB64}" alt="" /></div>
          <div><strong>Marcos F. Zingaretti</strong><span>Desarrollador web full stack</span></div>
        </div>`,
      )}
      <div class="swipe">Deslizá para ver más ${icon("arrow-right", 30, "#ff3b3b")}</div>
      ${foot()}
    </div>`,
    (n / total) * 100,
  );
}

function punto(c, s, total, n) {
  return canvas(
    `<div class="slide">
      ${top(c, n, total)}
      ${panel(
        `<div class="ib">${icon(s.icono, 76, "#ff3b3b")}</div>
        <h2 style="font-size:${h2Size(s.titulo)}px">${s.titulo}</h2>
        <p class="body">${s.texto}</p>`,
      )}
      ${s.nota ? notaBox(s.nota) : ""}
      ${foot()}
    </div>`,
    (n / total) * 100,
  );
}

function lista(c, s, total, n) {
  return canvas(
    `<div class="slide">
      ${top(c, n, total)}
      ${panel(
        `<h2 style="font-size:${h2Size(s.titulo)}px">${s.titulo}</h2>
        ${s.texto ? `<p class="body">${s.texto}</p>` : ""}
        <div class="cards">
          ${s.items
            .map(
              (it) => `<div class="card">
                <div class="ib">${icon(it.icono, 44, "#ff3b3b")}</div>
                <div><h3>${it.titulo}</h3>${it.texto ? `<p>${it.texto}</p>` : ""}</div>
              </div>`,
            )
            .join("")}
        </div>`,
        "tight",
      )}
      ${foot()}
    </div>`,
    (n / total) * 100,
  );
}

function dato(c, s, total, n) {
  return canvas(
    `<div class="slide">
      ${top(c, n, total)}
      ${panel(
        `<div class="dato">
          <span class="valor">${s.valor}</span>
          <span class="etiqueta">${s.etiqueta}</span>
          ${s.texto ? `<p class="body" style="margin-top:20px">${s.texto}</p>` : ""}
        </div>`,
      )}
      ${foot()}
    </div>`,
    (n / total) * 100,
  );
}

function cierre(c, s, total, n) {
  return canvas(
    `<div class="slide">
      ${top(c, n, total)}
      <div class="panel" style="align-items:center;text-align:center;gap:40px">
        <div class="tex"></div>
        <div class="ring r1"></div>
        <div class="ring r2"></div>
        <h2 class="grad" style="font-size:74px">${s.titulo}</h2>
        <p class="lead" style="max-width:760px">${s.texto}</p>
        <div class="pill">${icon("whatsapp-logo", 38, "#ffffff")} Hablar por WhatsApp</div>
      </div>
      ${foot()}
    </div>`,
    (n / total) * 100,
  );
}

const RENDERERS = { punto, lista, dato, cierre };

function buildSlides(c) {
  const total = c.slides.length + 1;
  const slides = [{ file: "01-portada", html: cover(c, total, 1) }];
  c.slides.forEach((s, i) => {
    const n = i + 2;
    const name = n === total ? `${pad(n)}-cierre` : pad(n);
    slides.push({ file: name, html: RENDERERS[s.tipo](c, s, total, n) });
  });
  return slides;
}

function captionFile(c) {
  return `${c.caption}\n\n${c.hashtags.map((h) => `#${h}`).join(" ")}\n`;
}

/* ----------------------------- Render ----------------------------- */

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    "chromium",
    "chromium-browser",
    "google-chrome",
    "google-chrome-stable",
  ].filter(Boolean);
  for (const c of candidates) {
    if (c.includes("/") && spawnSync(c, ["--version"]).status === 0) return c;
    const w = spawnSync("which", [c], { encoding: "utf8" });
    if (w.status === 0 && w.stdout.trim()) return w.stdout.trim();
  }
  return null;
}

class CDP {
  constructor(ws) {
    this.ws = ws;
    this.id = 0;
    this.pending = new Map();
    ws.addEventListener("message", (e) => {
      const m = JSON.parse(e.data);
      if (m.id && this.pending.has(m.id)) {
        const { resolve, reject } = this.pending.get(m.id);
        this.pending.delete(m.id);
        m.error ? reject(new Error(m.error.message)) : resolve(m.result);
      }
    });
  }
  send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = ++this.id;
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
}

async function waitForBrowser() {
  for (let i = 0; i < 100; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/version`);
      if (r.ok) return;
    } catch {
      /* arrancando */
    }
    await sleep(150);
  }
  throw new Error("Chromium no respondió");
}

/* Detecta si el contenido de una placa se recorta (el panel y el slide usan overflow:hidden) */
const MEASURE = `(() => {
  const deco = (el) => el.classList.contains("tex") || el.classList.contains("ring");
  const worst = (box) => {
    if (!box) return 0;
    const cs = getComputedStyle(box);
    const r = box.getBoundingClientRect();
    const limit = r.bottom - parseFloat(cs.paddingBottom);
    const start = r.top + parseFloat(cs.paddingTop);
    let out = 0;
    for (const el of box.children) {
      if (deco(el)) continue;
      const e = el.getBoundingClientRect();
      out = Math.max(out, e.bottom - limit, start - e.top);
    }
    return Math.round(out);
  };
  return Math.max(worst(document.querySelector(".slide")), worst(document.querySelector(".panel")));
})()`;

async function shoot(cdp, workDir, outPath, html) {
  const file = path.join(workDir, `${path.basename(outPath, ".jpg")}.html`);
  writeFileSync(file, html);
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 1080,
    height: 1350,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await cdp.send("Page.navigate", { url: `file://${file}` });
  await sleep(400);
  await cdp.send("Runtime.evaluate", {
    expression:
      "Promise.all([document.fonts.ready, ...[...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; }))])",
    awaitPromise: true,
  });
  await sleep(250);
  const { result } = await cdp.send("Runtime.evaluate", {
    expression: MEASURE,
    returnByValue: true,
  });
  if (typeof result.value === "number" && result.value > 1) {
    console.log(`  ! ${path.basename(outPath)}: el contenido se recorta ${result.value}px`);
  }
  const { data: b64 } = await cdp.send("Page.captureScreenshot", { format: "jpeg", quality: 92 });
  writeFileSync(outPath, Buffer.from(b64, "base64"));
  return outPath;
}

const chromePath = findChrome();
if (!chromePath) {
  console.error("No encontré Chromium. Definí CHROME_PATH.");
  process.exit(1);
}

mkdirSync(OUT, { recursive: true });

const workDir = mkdtempSync(path.join(tmpdir(), "ig-carrusel-work-"));
const profileDir = mkdtempSync(path.join(tmpdir(), "ig-carrusel-profile-"));
const chrome = spawn(
  chromePath,
  [
    "--headless=new",
    "--no-sandbox",
    "--disable-gpu",
    "--disable-dev-shm-usage",
    "--hide-scrollbars",
    "--no-first-run",
    "--no-default-browser-check",
    `--remote-debugging-port=${DEBUG_PORT}`,
    `--user-data-dir=${profileDir}`,
    "about:blank",
  ],
  { stdio: ["ignore", "ignore", "ignore"] },
);

try {
  await waitForBrowser();
  const list = await (await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/list`)).json();
  const page = list.find((t) => t.type === "page");
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((res, rej) => {
    ws.addEventListener("open", res);
    ws.addEventListener("error", rej);
  });
  const cdp = new CDP(ws);
  await cdp.send("Page.enable");

  for (const c of carousels) {
    const dir = path.join(OUT, c.id);
    mkdirSync(dir, { recursive: true });
    const slides = buildSlides(c);
    console.log(`${c.id} (${slides.length} placas):`);
    for (const s of slides) {
      await shoot(cdp, workDir, path.join(dir, `${s.file}.jpg`), s.html);
      console.log(`  ✓ carruseles/${c.id}/${s.file}.jpg`);
    }
    writeFileSync(path.join(dir, "caption.txt"), captionFile(c));
    console.log(`  ✓ carruseles/${c.id}/caption.txt`);
  }

  ws.close();
} finally {
  chrome.kill("SIGKILL");
  rmSync(workDir, { recursive: true, force: true });
  rmSync(profileDir, { recursive: true, force: true });
}
