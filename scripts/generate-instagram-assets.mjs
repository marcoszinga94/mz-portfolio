import { spawn, spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

/**
 * Genera imágenes para Instagram con la identidad del sitio:
 *  - public/Images/Instagram/feed/                imágenes 1080x1350 (4:5)
 *  - public/Images/Instagram/stories/             imágenes 1080x1920 (9:16)
 *  - public/Images/Instagram/stories/proyectos/   una story por proyecto
 *
 * Los reels (videos animados) se generan aparte con `npm run generate-reels`.
 *
 * Uso:
 *   npm run generate-instagram
 */

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "public/Images/Instagram");
const DEBUG_PORT = Number(process.env.CHROME_PORT || 9355);

const data = (await import("../src/data/cv.ts")).default;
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
  const def = ph.icons[name];
  if (!def) return "";
  const w = def.width || ph.width || 256;
  const h = def.height || ph.height || 256;
  return `<svg viewBox="0 0 ${w} ${h}" width="${size}" height="${size}" fill="${color}" xmlns="http://www.w3.org/2000/svg">${def.body}</svg>`;
}

const BASE_CSS = `
  * { margin:0; padding:0; box-sizing:border-box; }
  @font-face { font-family:"Manrope"; src:url(data:font/woff2;base64,${fontB64}) format("woff2"); font-weight:200 800; font-style:normal; font-display:block; }
  html, body { background:#000; }
  body { font-family:"Manrope", system-ui, sans-serif; color:#ededed; -webkit-font-smoothing:antialiased; text-rendering:optimizeLegibility; }
  .canvas { position:relative; overflow:hidden; background:#000; }
  .aurora { position:absolute; border-radius:9999px; filter:blur(170px); }
  .slide { position:absolute; inset:0; padding:92px 76px; display:flex; flex-direction:column; gap:30px; }
  .canvas.tall .slide { justify-content:center; }
  .eyebrow { display:inline-flex; align-items:center; gap:14px; font-size:30px; font-weight:700; letter-spacing:3px; text-transform:uppercase; color:#ff3b3b; }
  .eyebrow .dot { width:12px; height:12px; border-radius:9999px; background:#ff3b3b; }
  h1 { font-size:84px; font-weight:800; line-height:1.03; letter-spacing:-0.03em; }
  h2 { font-size:64px; font-weight:800; line-height:1.07; letter-spacing:-0.03em; }
  .grad { background:linear-gradient(95deg,#ffffff,#9b9b9b); -webkit-background-clip:text; background-clip:text; color:transparent; }
  .lead { font-size:34px; line-height:1.4; color:rgba(237,237,237,0.7); }
  .grow { flex:1 1 auto; }
`;

const AURORAS = `
  <div class="aurora" style="width:760px;height:760px;background:#ff3b3b;left:-260px;top:-280px;opacity:.20"></div>
  <div class="aurora" style="width:620px;height:620px;background:#ff7676;right:-220px;bottom:-260px;opacity:.13"></div>
`;

function wrap(height, inner, extraCss = "") {
  return `<!doctype html><html lang="es"><head><meta charset="utf-8" /><style>${BASE_CSS}${extraCss}</style></head><body><div class="canvas${height > 1500 ? " tall" : ""}" style="width:1080px;height:${height}px">${AURORAS}${inner}</div></body></html>`;
}

/* ----------------------------- Slides ----------------------------- */

const services = data.servicios;
const serviceIcon = (s) => (s.icono.startsWith("ph:") ? s.icono.slice(3) : s.icono);

function slideIntro(h) {
  return wrap(
    1350,
    `
    <div class="slide intro">
      <div class="eyebrow"><span class="dot"></span> La Carlota · Córdoba</div>
      <h1 class="grad">Webs y sistemas que convierten visitas en clientes</h1>
      <p class="lead">Desarrollo web y software a medida para tu negocio.</p>
      <div class="grow"></div>
      <div class="selfie"><img src="data:image/webp;base64,${selfieB64}" alt="" /></div>
      <div class="sign"><strong>Marcos F. Zingaretti</strong><span>Desarrollador web full stack</span></div>
    </div>`,
    `
    .intro .selfie { width:300px;height:300px;border-radius:9999px;overflow:hidden;border:6px solid #ff3b3b;box-shadow:0 0 0 16px rgba(255,59,59,.12);align-self:center; }
    .intro .selfie img { width:100%;height:100%;object-fit:cover;filter:saturate(.92) brightness(.98); }
    .intro .sign { display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px; }
    .intro .sign strong { font-size:36px;font-weight:700; }
    .intro .sign span { font-size:24px;color:rgba(237,237,237,.55); }
  `,
  );
}

function slideServicios(h) {
  return wrap(
    1350,
    `
    <div class="slide">
      <div class="eyebrow">Servicios</div>
      <h2>Lo que puedo hacer por tu negocio</h2>
      <div class="service-list">
        ${services
          .map((s) => {
            const ic = s.icono.startsWith("ph:") ? s.icono.slice(3) : s.icono;
            return `<div class="srow">
              <div class="sicon">${icon(ic, 38, "#ff3b3b")}</div>
              <div><h3>${s.nombre}</h3><p>${s.descripcion}</p></div>
            </div>`;
          })
          .join("")}
      </div>
    </div>`,
    `
    .service-list { display:flex;flex-direction:column;gap:26px;margin-top:14px; }
    .srow { display:flex;gap:28px;align-items:flex-start;background:#181818;border:1px solid #313131;border-radius:24px;padding:34px; }
    .sicon { width:76px;height:76px;border-radius:18px;background:#1f1f1f;display:grid;place-items:center;flex-shrink:0; }
    .srow h3 { font-size:34px;font-weight:700; }
    .srow p { font-size:26px;color:rgba(237,237,237,.68);margin-top:8px;line-height:1.35; }
  `,
  );
}

function slideProyectos(h) {
  const proyectos = data.proyectos.slice(0, 6);
  return wrap(
    1350,
    `
    <div class="slide">
      <div class="eyebrow">Proyectos</div>
      <h2>Sistemas y webs que ya están funcionando</h2>
      <div class="proj-grid">
        ${proyectos
          .map((p) => {
            const b64 = readB64(`public/Images/paginas/${p.imagen}.webp`);
            return `<div class="pcard"><img src="data:image/webp;base64,${b64}" alt="" /><div class="plabel">${p.nombre}</div></div>`;
          })
          .join("")}
      </div>
    </div>`,
    `
    .proj-grid { display:grid;grid-template-columns:repeat(2,1fr);gap:22px;margin-top:10px;flex:1; }
    .pcard { position:relative;border-radius:18px;overflow:hidden;border:1px solid #313131;background:#181818; }
    .pcard img { width:100%;height:100%;object-fit:cover;object-position:top center; }
    .pcard .plabel { position:absolute;left:0;right:0;bottom:0;padding:18px 22px;font-size:26px;font-weight:700;background:linear-gradient(to top,rgba(0,0,0,.92),transparent); }
  `,
  );
}

function slideResultados(h) {
  return wrap(
    1350,
    `
    <div class="slide" style="justify-content:center">
      <div class="eyebrow" style="align-self:center">Resultados</div>
      <h2 style="text-align:center">Trabajo entregado, no promesas</h2>
      <div class="metrics">
        ${data.metricas
          .map(
            (m) =>
              `<div class="metric"><span class="value">${m.valor}</span><span class="label">${m.etiqueta}</span></div>`,
          )
          .join("")}
      </div>
    </div>`,
    `
    .metrics { display:flex;flex-direction:column;gap:24px;margin-top:20px; }
    .metric { display:flex;align-items:center;justify-content:space-between;gap:24px;background:#181818;border:1px solid #313131;border-radius:24px;padding:44px; }
    .metric .value { font-size:96px;font-weight:800;color:#ff3b3b;letter-spacing:-0.03em; }
    .metric .label { font-size:32px;color:rgba(237,237,237,.72);text-align:right; }
  `,
  );
}

function slideCta(h) {
  return wrap(
    1350,
    `
    <div class="slide" style="justify-content:center;align-items:center;text-align:center;gap:40px">
      <div class="eyebrow"><span class="dot"></span> Contacto</div>
      <h2 class="grad" style="font-size:88px">Contame tu idea</h2>
      <p class="lead">Te respondo en menos de 24 horas. Sin costo y sin compromiso.</p>
      <div class="pill">${icon("whatsapp-logo", 40, "#ffffff")} Hablar por WhatsApp</div>
      <div class="site">marcoszingaretti.com.ar</div>
    </div>`,
    `
    .pill { display:inline-flex;align-items:center;gap:18px;background:#ff3b3b;color:#fff;font-size:36px;font-weight:700;border-radius:9999px;padding:30px 52px; }
    .site { font-size:30px;color:rgba(237,237,237,.5);letter-spacing:1px; }
  `,
  );
}

function slideProyecto(p, h) {
  const b64 = readB64(`public/Images/paginas/${p.imagen}.webp`);
  return wrap(
    1920,
    `
    <div class="slide" style="justify-content:center">
      <div class="eyebrow">Proyecto</div>
      <h2>${p.nombre}</h2>
      <p class="lead">${p.descripcion}</p>
      <div class="shot"><img src="data:image/webp;base64,${b64}" alt="" /></div>
    </div>`,
    `
    .shot { margin-top:16px;border-radius:26px;overflow:hidden;border:1px solid #313131;background:#181818; }
    .shot img { width:100%;display:block; }
  `,
  );
}

// Banner 3x1 (3240x1080) → se corta en 3 tiles de 1080x1080 para la grilla de Instagram
const BANNER_CSS = `
  * { margin:0; padding:0; box-sizing:border-box; }
  @font-face { font-family:"Manrope"; src:url(data:font/woff2;base64,${fontB64}) format("woff2"); font-weight:200 800; font-style:normal; font-display:block; }
  html, body { background:#000; }
  .banner { position:relative; width:3240px; height:1080px; display:flex; background:#000; overflow:hidden; font-family:"Manrope", system-ui, sans-serif; color:#ededed; }
  .banner .glow { position:absolute; border-radius:9999px; filter:blur(220px); }
  .tile { position:relative; width:1080px; height:1080px; padding:100px; display:flex; flex-direction:column; justify-content:center; gap:30px; }
  .eyebrow { display:inline-flex; align-items:center; gap:14px; font-size:30px; font-weight:700; letter-spacing:3px; text-transform:uppercase; color:#ff3b3b; }
  .tile h2 { font-size:66px; font-weight:800; line-height:1.05; letter-spacing:-0.03em; }
  .tile h3 { font-size:52px; font-weight:800; line-height:1.1; letter-spacing:-0.03em; }
  .grad { background:linear-gradient(95deg,#ffffff,#9b9b9b); -webkit-background-clip:text; background-clip:text; color:transparent; }
  .role { font-size:32px; color:rgba(237,237,237,0.72); margin-top:10px; }
  .loc { display:inline-flex; align-items:center; gap:14px; font-size:28px; color:rgba(237,237,237,0.72); }
  .loc .dot { width:12px; height:12px; border-radius:9999px; background:#ff3b3b; }
  .t1-selfie { width:280px; height:280px; border-radius:9999px; overflow:hidden; border:7px solid #ff3b3b; box-shadow:0 0 0 20px rgba(255,59,59,.12); }
  .t1-selfie img { width:100%; height:100%; object-fit:cover; filter:saturate(.92) brightness(.98); }
  .svc, .ct { list-style:none; display:flex; flex-direction:column; gap:22px; margin-top:8px; }
  .svc li, .ct li { display:flex; align-items:center; gap:22px; font-size:34px; font-weight:600; }
  .sico { width:72px; height:72px; border-radius:18px; background:#1f1f1f; border:1px solid #313131; display:grid; place-items:center; flex-shrink:0; }
  .cico { width:64px; height:64px; border-radius:16px; background:#1f1f1f; border:1px solid #313131; display:grid; place-items:center; flex-shrink:0; }
  .pill { display:inline-flex; align-items:center; gap:16px; align-self:flex-start; background:#ff3b3b; color:#fff; font-size:32px; font-weight:700; border-radius:9999px; padding:24px 44px; margin-top:12px; }
`;

function bannerHtml() {
  const serviceNames = services.map((s) => s.nombre);
  const serviceIcons = services.map((s) => icon(serviceIcon(s), 40, "#ff3b3b"));
  return `<!doctype html><html lang="es"><head><meta charset="utf-8" /><style>${BANNER_CSS}</style></head><body>
    <div class="banner">
      <div class="glow" style="width:1300px;height:1300px;background:#ff3b3b;left:-320px;top:-420px;opacity:.20"></div>
      <div class="glow" style="width:1200px;height:1200px;background:#ff7676;right:-320px;bottom:-420px;opacity:.13"></div>
      <div class="glow" style="width:900px;height:900px;background:#ff3b3b;left:1250px;top:640px;opacity:.10"></div>

      <div class="tile">
        <div class="t1-selfie"><img src="data:image/webp;base64,${selfieB64}" alt="" /></div>
        <div>
          <h2>Marcos F. Zingaretti</h2>
          <p class="role">Desarrollador web full stack</p>
        </div>
        <div class="loc"><span class="dot"></span> La Carlota · Córdoba · Argentina</div>
      </div>

      <div class="tile">
        <div class="eyebrow">Qué hago</div>
        <h3 class="grad">Webs y sistemas a medida</h3>
        <ul class="svc">
          ${serviceNames
            .map((n, i) => `<li><span class="sico">${serviceIcons[i]}</span>${n}</li>`)
            .join("")}
        </ul>
      </div>

      <div class="tile">
        <div class="eyebrow">Contacto</div>
        <h3 class="grad">Hablemos de tu proyecto</h3>
        <ul class="ct">
          <li><span class="cico">${icon("whatsapp-logo", 36, "#ff3b3b")}</span>+54 9 358 440 6950</li>
          <li><span class="cico">${icon("envelope-simple", 36, "#ff3b3b")}</span>marcoszinga94@gmail.com</li>
          <li><span class="cico">${icon("globe", 36, "#ff3b3b")}</span>marcoszingaretti.com.ar</li>
          <li><span class="cico">${icon("instagram-logo", 36, "#ff3b3b")}</span>@marcosfzinga</li>
        </ul>
        <div class="pill">${icon("whatsapp-logo", 34, "#ffffff")} Pedí tu presupuesto</div>
      </div>
    </div>
  </body></html>`;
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

async function shoot(cdp, workDir, outPath, html, height) {
  const file = path.join(workDir, `${path.basename(outPath, ".jpg")}.html`);
  writeFileSync(file, html);
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 1080,
    height,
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
  const { data: b64 } = await cdp.send("Page.captureScreenshot", { format: "jpeg", quality: 92 });
  writeFileSync(outPath, Buffer.from(b64, "base64"));
  return outPath;
}

async function shootBanner(cdp, workDir) {
  const file = path.join(workDir, "banner.html");
  writeFileSync(file, bannerHtml());
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 3240,
    height: 1080,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await cdp.send("Page.navigate", { url: `file://${file}` });
  await sleep(500);
  await cdp.send("Runtime.evaluate", {
    expression:
      "Promise.all([document.fonts.ready, ...[...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; }))])",
    awaitPromise: true,
  });
  await sleep(300);
  const { data: b64 } = await cdp.send("Page.captureScreenshot", { format: "png" });
  const bannerDir = path.join(OUT, "banner");
  mkdirSync(bannerDir, { recursive: true });
  const full = path.join(bannerDir, "banner-completo.png");
  writeFileSync(full, Buffer.from(b64, "base64"));
  const buffer = Buffer.from(b64, "base64");
  for (let i = 0; i < 3; i++) {
    await sharp(buffer)
      .extract({ left: i * 1080, top: 0, width: 1080, height: 1080 })
      .jpeg({ quality: 92 })
      .toFile(path.join(bannerDir, `${i + 1}.jpg`));
  }
  return bannerDir;
}

const chromePath = findChrome();
if (!chromePath) {
  console.error("No encontré Chromium. Definí CHROME_PATH.");
  process.exit(1);
}

mkdirSync(path.join(OUT, "feed"), { recursive: true });
mkdirSync(path.join(OUT, "stories", "proyectos"), { recursive: true });

const workDir = mkdtempSync(path.join(tmpdir(), "ig-work-"));
const profileDir = mkdtempSync(path.join(tmpdir(), "ig-profile-"));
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

const feedSlides = [
  ["1-intro", slideIntro],
  ["2-servicios", slideServicios],
  ["3-proyectos", slideProyectos],
  ["4-resultados", slideResultados],
  ["5-contacto", slideCta],
];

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

  console.log("Feed 1080x1350:");
  for (const [name, fn] of feedSlides) {
    await shoot(cdp, workDir, path.join(OUT, "feed", `${name}.jpg`), fn(1350), 1350);
    console.log(`  ✓ feed/${name}.jpg`);
  }

  console.log("Stories 1080x1920:");
  for (const [name, fn] of feedSlides) {
    await shoot(cdp, workDir, path.join(OUT, "stories", `${name}.jpg`), fn(1920), 1920);
    console.log(`  ✓ stories/${name}.jpg`);
  }

  console.log("Stories de proyectos:");
  for (const [i, p] of data.proyectos.entries()) {
    const name = `${String(i + 1).padStart(2, "0")}-${p.imagen}`;
    await shoot(
      cdp,
      workDir,
      path.join(OUT, "stories", "proyectos", `${name}.jpg`),
      slideProyecto(p, 1920),
      1920,
    );
    console.log(`  ✓ stories/proyectos/${name}.jpg`);
  }

  console.log("Banner 3x1 (3240x1080 → 3 tiles 1080x1080):");
  await shootBanner(cdp, workDir);
  console.log("  ✓ banner/banner-completo.png + banner/1.jpg, 2.jpg, 3.jpg");

  ws.close();
} finally {
  chrome.kill("SIGKILL");
  rmSync(workDir, { recursive: true, force: true });
  rmSync(profileDir, { recursive: true, force: true });
}
