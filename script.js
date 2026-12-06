/* =====================================================================
   CONTENIDO EDITABLE
   Para agregar un proyecto, copia un bloque { ... } y cambia los textos.
   "repo" es opcional: cuando el repositorio exista, agrega por ejemplo
     repo: "https://github.com/franco-wrnight/FieldSimulator",
   y la tarjeta mostrará el enlace automáticamente.
   ===================================================================== */

const PROJECTS = [
  {
    title: "Simulador de cálculo multivariable y física",
    code: "FieldSimulator · DifferentialCalc",
    summary: "Visualiza campos vectoriales 2D/3D e integra ecuaciones diferenciales con Runge-Kutta de 4º orden.",
    tags: ["C++", "RK4", "Física numérica"],
  },
  {
    title: "Agente de juego por valor esperado",
    code: "MightyWS",
    summary: "Agente en C++ que elige cada jugada calculando el valor esperado de las alternativas posibles.",
    tags: ["C++", "Probabilidad", "Agentes"],
  },
  {
    title: "Juez online autoalojado y homelab Linux",
    code: "entorno_domjudge_pa",
    summary: "DOMjudge en Docker con MariaDB y acceso por Tailscale, sobre un servidor Debian headless con control PWM del ventilador a nivel de kernel.",
    tags: ["Docker", "MariaDB", "Tailscale", "Debian"],
  },
  {
    title: "Prototipo de mantenimiento predictivo hidráulico",
    code: "mangueraHidraulica",
    summary: "Prototipo en Arduino que monitorea una manguera hidráulica para anticipar fallas.",
    tags: ["Arduino", "C++", "Sensores"],
  },
];

const SKILLS = {
  "Lenguajes": ["C", "C++", "Python", "x86-64 Assembly", "Bash"],
  "Herramientas": ["GCC", "GDB", "Makefiles", "LaTeX"],
  "Infraestructura": ["Linux", "Docker", "Git"],
};

/* ===================================================================== */

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function renderProjects() {
  const list = document.getElementById("project-list");
  for (const p of PROJECTS) {
    const card = el("article", "card");
    card.append(el("span", "code", p.code), el("h3", null, p.title), el("p", null, p.summary));

    const tags = el("ul", "tags");
    for (const t of p.tags) tags.append(el("li", null, t));
    card.append(tags);

    if (p.repo) {
      const link = el("a", "repo", "→ ver repositorio");
      link.href = p.repo;
      link.target = "_blank";
      link.rel = "noopener";
      card.append(link);
    }
    list.append(card);
  }
}

function renderSkills() {
  const box = document.getElementById("skill-list");
  for (const [group, items] of Object.entries(SKILLS)) {
    const col = el("div");
    col.append(el("h3", null, group));
    const ul = el("ul");
    for (const s of items) ul.append(el("li", null, s));
    col.append(ul);
    box.append(col);
  }
}

/* ===== Demo: campo vectorial 2D =====
   Cambia field() para dibujar otro campo. El dominio visible es
   x ∈ [-SPAN, SPAN] (y se ajusta a la proporción del lienzo). */

const SPAN = 3;
const field = (x, y) => [-y - 0.3 * x, x - 0.3 * y];

function setupField() {
  const canvas = document.getElementById("field-canvas");
  const readout = document.getElementById("field-readout");
  const ctx = canvas.getContext("2d");
  const css = getComputedStyle(document.documentElement);
  const colorA = css.getPropertyValue("--accent-2").trim();
  const colorB = css.getPropertyValue("--accent").trim();
  const grid = css.getPropertyValue("--border").trim();
  let w = 0, h = 0, scale = 1;

  const toWorld = (px, py) => [(px - w / 2) / scale, -(py - h / 2) / scale];

  function draw() {
    const dpr = window.devicePixelRatio || 1;
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    scale = w / (2 * SPAN);
    ctx.clearRect(0, 0, w, h);

    ctx.strokeStyle = grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, h / 2); ctx.lineTo(w, h / 2);
    ctx.moveTo(w / 2, 0); ctx.lineTo(w / 2, h);
    ctx.stroke();

    const step = Math.max(28, w / 28);
    let maxMag = 0;
    const samples = [];
    for (let py = step / 2; py < h; py += step) {
      for (let px = step / 2; px < w; px += step) {
        const [fx, fy] = field(...toWorld(px, py));
        const mag = Math.hypot(fx, fy);
        maxMag = Math.max(maxMag, mag);
        samples.push([px, py, fx, fy, mag]);
      }
    }

    for (const [px, py, fx, fy, mag] of samples) {
      if (mag === 0) continue;
      const t = mag / maxMag;
      const len = step * 0.42 * (0.35 + 0.65 * t);
      const ux = fx / mag, uy = -fy / mag;
      const x2 = px + ux * len, y2 = py + uy * len;
      ctx.strokeStyle = ctx.fillStyle = t > 0.5 ? colorB : colorA;
      ctx.globalAlpha = 0.35 + 0.65 * t;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(px, py); ctx.lineTo(x2, y2);
      ctx.stroke();
      const head = 4;
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - head * (ux - uy * 0.6), y2 - head * (uy + ux * 0.6));
      ctx.lineTo(x2 - head * (ux + uy * 0.6), y2 - head * (uy - ux * 0.6));
      ctx.closePath();
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  canvas.addEventListener("pointermove", (e) => {
    const r = canvas.getBoundingClientRect();
    const [x, y] = toWorld(e.clientX - r.left, e.clientY - r.top);
    const [fx, fy] = field(x, y);
    const f = (n) => n.toFixed(2);
    readout.textContent = `F(${f(x)}, ${f(y)}) = (${f(fx)}, ${f(fy)})`;
  });

  new ResizeObserver(draw).observe(canvas);
}

renderProjects();
renderSkills();
setupField();
document.getElementById("year").textContent = new Date().getFullYear();
