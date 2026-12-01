import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataModule = await import("../src/data/cv.ts");
const data = dataModule.default;
const proyectosPublicos = dataModule.proyectosPublicos;
const instalablesPublicos = dataModule.instalablesPublicos;

const COLORS = {
  accent: "#ff3b3b",
  medio: "#ff7676",
  claro: "#fff5f5",
  oscuro: "#0a0a0a",
  fondo: "#1a1a2e",
  white: "#ffffff",
  lightGray: "#e0e0e0",
  textDark: "#1a1a2e",
  textGray: "#666666",
};

const MARGIN = 50;
const PAGE_WIDTH = 595.28;
const CONTENT_WIDTH = PAGE_WIDTH - 2 * MARGIN;
const BOTTOM_MARGIN = 50;

let pageNum = 0;

const doc = new PDFDocument({
  size: "A4",
  margin: MARGIN,
  info: {
    Title: "CV - Marcos F. Zingaretti",
    Author: "Marcos F. Zingaretti",
    Subject: "Curriculum Vitae - Full Stack Web Developer",
    Keywords:
      "Web Developer, Full Stack, React, Astro, TypeScript, JavaScript, Python, Rust, Node.js",
  },
});

const outputPath = path.join(__dirname, "../public/CV_Marcos_Zingaretti.pdf");
const writeStream = fs.createWriteStream(outputPath);
doc.pipe(writeStream);

function addFooter() {
  const savedY = doc.y;
  const ph = doc.page.height;
  const fy = ph - BOTTOM_MARGIN - 30;
  doc.font("Helvetica").fontSize(7.5).fillColor(COLORS.textGray);
  doc.text(
    "CV - Marcos F. Zingaretti | Full Stack Web Developer | " + new Date().getFullYear(),
    MARGIN,
    fy,
    { width: CONTENT_WIDTH, align: "center" },
  );
  doc.text("Página " + pageNum, MARGIN, fy + 11, { width: CONTENT_WIDTH, align: "center" });
  doc
    .moveTo(MARGIN, fy - 8)
    .lineTo(PAGE_WIDTH - MARGIN, fy - 8)
    .strokeColor(COLORS.lightGray)
    .lineWidth(0.5)
    .stroke();
  doc.y = savedY;
}

doc.on("pageAdded", () => {
  pageNum++;
  addFooter();
});

pageNum = 1;
addFooter();

function addSectionLine(y) {
  doc
    .moveTo(MARGIN, y)
    .lineTo(PAGE_WIDTH - MARGIN, y)
    .strokeColor(COLORS.accent)
    .lineWidth(1)
    .stroke();
  return y + 10;
}

function addSectionHeader(text, y) {
  y = addSectionLine(y || doc.y + 5);
  doc.font("Helvetica-Bold").fontSize(15).fillColor(COLORS.accent);
  doc.text(text, MARGIN, y, { width: CONTENT_WIDTH });
  return doc.y + 4;
}

const FOOTER_RESERVE = 40;

function checkPageBreak(needed) {
  if (doc.y + needed > doc.page.height - BOTTOM_MARGIN - FOOTER_RESERVE) {
    doc.addPage();
  }
  return doc.y;
}

// ==================== HEADER ====================
doc.rect(0, 0, PAGE_WIDTH, 130).fill(COLORS.fondo);

doc.font("Helvetica-Bold").fontSize(26).fillColor(COLORS.white);
doc.text("MARCOS F. ZINGARETTI", MARGIN, 35, { width: CONTENT_WIDTH });

doc.font("Helvetica").fontSize(13).fillColor(COLORS.medio);
doc.text("Full Stack Web Developer", MARGIN, 68, { width: CONTENT_WIDTH });

doc.font("Helvetica").fontSize(8.5).fillColor(COLORS.claro);
doc.text("Córdoba, Argentina  ·  marcoszinga94@gmail.com  ·  +54 9 358 440 6950", MARGIN, 92, {
  width: CONTENT_WIDTH,
});
doc.text("github.com/marcoszinga94  ·  marcoszingaretti.com.ar", MARGIN, 105, {
  width: CONTENT_WIDTH,
});

doc
  .moveTo(MARGIN, 120)
  .lineTo(PAGE_WIDTH - MARGIN, 120)
  .strokeColor(COLORS.accent)
  .lineWidth(2)
  .stroke();

doc.y = 140;

// ==================== PERFIL PROFESIONAL ====================
doc.y = addSectionHeader("PERFIL PROFESIONAL");

data.sobreMi.forEach((p, i) => {
  doc.y = checkPageBreak(60);
  doc.font("Helvetica").fontSize(10).fillColor(COLORS.textDark);
  doc.text(p, MARGIN, doc.y, {
    width: CONTENT_WIDTH,
    lineGap: 3,
    paragraphGap: i < data.sobreMi.length - 1 ? 8 : 12,
  });
});

// ==================== LENGUAJES ====================
doc.y = checkPageBreak(60);
doc.y = addSectionHeader("LENGUAJES Y STACK");

doc.font("Helvetica").fontSize(10).fillColor(COLORS.textDark);
doc.text(data.lenguajes.map((lenguaje) => lenguaje.nombre).join("  ·  "), MARGIN, doc.y, {
  width: CONTENT_WIDTH,
  lineGap: 2,
  paragraphGap: 12,
});

// ==================== EXPERIENCIA ====================
doc.y = checkPageBreak(80);
doc.y = addSectionHeader("EXPERIENCIA Y FORMACIÓN");

data.experiencias.forEach((exp, i) => {
  doc.y = checkPageBreak(80);
  if (i > 0) {
    doc
      .moveTo(MARGIN, doc.y)
      .lineTo(PAGE_WIDTH - MARGIN, doc.y)
      .strokeColor(COLORS.lightGray)
      .lineWidth(0.5)
      .stroke();
    doc.y += 8;
  }
  const py = doc.y;
  doc.font("Helvetica").fontSize(9).fillColor(COLORS.textGray);
  doc.text(exp.fecha, MARGIN, py);
  doc.font("Helvetica-Bold").fontSize(11).fillColor(COLORS.textDark);
  doc.text(exp.titulo, MARGIN + 80, py, { width: CONTENT_WIDTH - 80 });
  doc.y = py + 16;
  doc.font("Helvetica").fontSize(10).fillColor(COLORS.textDark);
  doc.text(exp.descripcion, MARGIN, doc.y, { width: CONTENT_WIDTH, lineGap: 2, paragraphGap: 8 });
});

// ==================== PROYECTOS ====================
doc.y = checkPageBreak(160);
doc.y = addSectionHeader("PROYECTOS");

proyectosPublicos.forEach((proy, i) => {
  doc.y = checkPageBreak(100);
  if (i > 0) {
    doc
      .moveTo(MARGIN, doc.y)
      .lineTo(PAGE_WIDTH - MARGIN, doc.y)
      .strokeColor(COLORS.lightGray)
      .lineWidth(0.5)
      .stroke();
    doc.y += 8;
  }
  doc.font("Helvetica-Bold").fontSize(11).fillColor(COLORS.accent);
  doc.text(proy.nombre, MARGIN, doc.y);
  doc.y += 14;
  if (proy.tecnologias?.length) {
    doc.font("Helvetica-Oblique").fontSize(9).fillColor(COLORS.textGray);
    doc.text("Tecnologias: " + proy.tecnologias.join(", "), MARGIN, doc.y, {
      width: CONTENT_WIDTH,
    });
    doc.y += 12;
  }
  doc.font("Helvetica").fontSize(10).fillColor(COLORS.textDark);
  doc.text(proy.descripcion, MARGIN, doc.y, { width: CONTENT_WIDTH, lineGap: 2, paragraphGap: 4 });
  if (proy.enlace) {
    doc.y += 4;
    doc.font("Helvetica").fontSize(9).fillColor(COLORS.accent);
    doc.text(proy.enlace, MARGIN, doc.y, {
      width: CONTENT_WIDTH,
      link: proy.enlace,
      underline: true,
    });
    doc.y += 12;
  }
});

// ==================== APPS DE ESCRITORIO ====================
doc.y = checkPageBreak(160);
doc.y = addSectionHeader("APPS DE ESCRITORIO");

instalablesPublicos.forEach((app, i) => {
  doc.y = checkPageBreak(70);
  if (i > 0) {
    doc
      .moveTo(MARGIN, doc.y)
      .lineTo(PAGE_WIDTH - MARGIN, doc.y)
      .strokeColor(COLORS.lightGray)
      .lineWidth(0.5)
      .stroke();
    doc.y += 8;
  }

  doc.font("Helvetica-Bold").fontSize(11).fillColor(COLORS.accent);
  doc.text(app.nombre, MARGIN, doc.y);
  doc.y += 14;

  doc.font("Helvetica-Oblique").fontSize(9).fillColor(COLORS.textGray);
  doc.text(`${app.plataformas.join(" / ")} · ${app.version} · ${app.peso}`, MARGIN, doc.y, {
    width: CONTENT_WIDTH,
  });
  doc.y += 12;

  doc.font("Helvetica").fontSize(10).fillColor(COLORS.textDark);
  doc.text(app.descripcion, MARGIN, doc.y, { width: CONTENT_WIDTH, lineGap: 2, paragraphGap: 4 });

  doc.y += 4;
  doc.font("Helvetica").fontSize(9).fillColor(COLORS.accent);
  doc.text(app.enlace, MARGIN, doc.y, {
    width: CONTENT_WIDTH,
    link: app.enlace,
    underline: true,
  });
  doc.y += 12;
});

// ==================== IDIOMAS ====================
doc.y = checkPageBreak(40);
doc.y = addSectionHeader("IDIOMAS");
doc.font("Helvetica-Bold").fontSize(10).fillColor(COLORS.textDark);
doc.text("Español - Nativo", MARGIN, doc.y);
doc.y += 16;
doc.text("Inglés - Técnico / Profesional (B2-C1)", MARGIN, doc.y);

const totalPageCount = pageNum;

writeStream.on("finish", () => {
  const stats = fs.statSync(outputPath);
  console.log("OK: CV generado en " + outputPath);
  console.log("Tamaño: " + (stats.size / 1024).toFixed(1) + " KB");
  console.log("Páginas: " + totalPageCount);
});

doc.end();
