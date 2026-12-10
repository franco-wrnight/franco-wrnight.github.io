/* =====================================================================
   EDITABLE CONTENT / CONTENIDO EDITABLE
   Every text has an English (en) and a Spanish (es) version.
   To add a project, copy a { ... } block and change the texts.
   "repo" is optional: when the repository exists, add e.g.
     repo: "https://github.com/franco-wrnight/FieldSimulator",
   and the card will show the link automatically.
   ===================================================================== */

const PROJECTS = [
  {
    code: "FieldSimulator · DifferentialCalc",
    title: { en: "Multivariable Calculus & Physics Simulator", es: "Simulador de cálculo multivariable y física" },
    summary: {
      en: "Visualizes 2D/3D vector fields and integrates differential equations with 4th-order Runge-Kutta.",
      es: "Visualiza campos vectoriales 2D/3D e integra ecuaciones diferenciales con Runge-Kutta de 4º orden.",
    },
    tags: ["C++", "RK4", { en: "Numerical physics", es: "Física numérica" }],
  },
  {
    code: "MightyWS",
    title: { en: "Expected-Value Game Agent", es: "Agente de juego por valor esperado" },
    summary: {
      en: "C++ agent that picks each move by computing the expected value of the possible alternatives.",
      es: "Agente en C++ que elige cada jugada calculando el valor esperado de las alternativas posibles.",
    },
    tags: ["C++", { en: "Probability", es: "Probabilidad" }, { en: "Agents", es: "Agentes" }],
  },
  {
    code: "entorno_domjudge_pa",
    title: { en: "Self-Hosted Online Judge & Linux Homelab", es: "Juez online autoalojado y homelab Linux" },
    summary: {
      en: "DOMjudge on Docker with MariaDB, reachable over Tailscale, on a headless Debian server with kernel-level PWM fan control.",
      es: "DOMjudge en Docker con MariaDB y acceso por Tailscale, sobre un servidor Debian headless con control PWM del ventilador a nivel de kernel.",
    },
    tags: ["Docker", "MariaDB", "Tailscale", "Debian"],
  },
  {
    code: "mangueraHidraulica",
    title: { en: "Hydraulic Predictive Maintenance Prototype", es: "Prototipo de mantenimiento predictivo hidráulico" },
    summary: {
      en: "Arduino prototype that monitors a hydraulic hose to anticipate failures.",
      es: "Prototipo en Arduino que monitorea una manguera hidráulica para anticipar fallas.",
    },
    tags: ["Arduino", "C++", { en: "Sensors", es: "Sensores" }],
  },
  {
    code: "beecrowd",
    title: { en: "Beecrowd Solutions", es: "Soluciones de Beecrowd" },
    summary: {
      en: "My solutions to Beecrowd problems, my favorite judge, organized by category with a Makefile to build and run each one.",
      es: "Mis soluciones a problemas de Beecrowd, mi juez favorito, ordenadas por categoría con un Makefile para compilar y ejecutar cada una.",
    },
    tags: ["C", "C++", "Make", { en: "Competitive programming", es: "Programación competitiva" }],
    repo: "https://github.com/franco-wrnight/beecrowd",
  },
];

const SKILLS = [
  { group: { en: "Languages", es: "Lenguajes" }, items: ["C", "C++", "Java", "Python", "x86-64 Assembly", "Bash"] },
  { group: { en: "Tools", es: "Herramientas" }, items: ["GCC", "GDB", "Makefiles", "LaTeX"] },
  { group: { en: "Infrastructure", es: "Infraestructura" }, items: ["Linux", "Docker", "Git"] },
];

/* Texts of the page itself (elements with data-i18n="key" in index.html). */
const UI = {
  en: {
    "nav.services": "services",
    "nav.projects": "projects",
    "nav.skills": "skills",
    "nav.demos": "demos",
    "hero.subtitle": "Computer Engineering (Ingeniería Civil en Informática) · Universidad Técnica Federico Santa María",
    "hero.bio": "Second-year student at UTFSM, Chile. I'm into low-level C/C++, numerical physics simulations and competitive programming on Beecrowd, Codeforces, Kattis and CSES. Outside class I run Linux servers at home with Debian, Docker and Tailscale.",
    "services.title": "Services",
    "services.tech.title": "Technical work",
    "services.tech.text": "Diagnosis, maintenance, setup and repair of computers and their software.",
    "services.recovery.title": "Data recovery",
    "services.recovery.text": "Recovering files from drives with logical failures: deleted files, formatted or corrupted partitions and damaged file systems. Physically damaged drives are not handled.",
    "services.contact": "Get in touch:",
    "projects.title": "Projects",
    "projects.repo": "→ view repository",
    "skills.title": "Skills",
    "demos.title": "Interactive demos",
    "demos.intro": "Particles advected through a 2D vector field with RK4. Pick a preset or write your own field.",
    "demos.preset": "Preset",
    "demos.custom": "Custom",
    "demos.hint": "Allowed: x, y, numbers, + − * / ^, sin, cos, tan, exp, log, sqrt, abs, atan2, PI.",
    "demos.apply": "Apply",
    "demos.pause": "Pause",
    "demos.play": "Play",
    "demos.reset": "Reset particles",
    "demos.error": "Invalid expression: ",
    "footer": "Plain HTML, CSS and JS",
    "doc.title": "Franco González Fuentes · Computer Engineering",
  },
  es: {
    "nav.services": "servicios",
    "nav.projects": "proyectos",
    "nav.skills": "skills",
    "nav.demos": "demos",
    "hero.subtitle": "Ingeniería Civil en Informática · Universidad Técnica Federico Santa María",
    "hero.bio": "Estudiante de segundo año en la UTFSM, Chile. Me interesan la programación de bajo nivel en C/C++, las simulaciones físicas numéricas y la programación competitiva en Beecrowd, Codeforces, Kattis y CSES. Fuera de clases administro servidores Linux en casa con Debian, Docker y Tailscale.",
    "services.title": "Servicios",
    "services.tech.title": "Trabajo técnico",
    "services.tech.text": "Diagnóstico, mantención, configuración y reparación de computadores y su software.",
    "services.recovery.title": "Recuperación de datos",
    "services.recovery.text": "Recupero archivos de discos con fallo lógico: archivos borrados, particiones formateadas o corruptas y sistemas de archivos dañados. No trabajo discos con daño físico.",
    "services.contact": "Contacto:",
    "projects.title": "Proyectos",
    "projects.repo": "→ ver repositorio",
    "skills.title": "Skills",
    "demos.title": "Demos interactivas",
    "demos.intro": "Partículas que se mueven por un campo vectorial 2D integradas con RK4. Elige un campo predefinido o escribe el tuyo.",
    "demos.preset": "Campo",
    "demos.custom": "Personalizado",
    "demos.hint": "Permitido: x, y, números, + − * / ^, sin, cos, tan, exp, log, sqrt, abs, atan2, PI.",
    "demos.apply": "Aplicar",
    "demos.pause": "Pausar",
    "demos.play": "Reanudar",
    "demos.reset": "Reiniciar partículas",
    "demos.error": "Expresión inválida: ",
    "footer": "HTML, CSS y JS sin frameworks",
    "doc.title": "Franco González Fuentes · Ingeniería Civil en Informática",
  },
};

/* Fields available in the demo's dropdown. */
const PRESETS = [
  { name: { en: "Spiral sink", es: "Espiral convergente" }, fx: "-y - 0.3*x", fy: "x - 0.3*y" },
  { name: { en: "Vortex", es: "Vórtice" }, fx: "-y", fy: "x" },
  { name: { en: "Saddle", es: "Punto silla" }, fx: "x", fy: "-y" },
  { name: { en: "Waves", es: "Ondas" }, fx: "sin(y)", fy: "sin(x)" },
  { name: { en: "Pendulum (phase space)", es: "Péndulo (espacio de fases)" }, fx: "y", fy: "-sin(x) - 0.2*y" },
  { name: { en: "Van der Pol", es: "Van der Pol" }, fx: "y", fy: "(1 - x^2)*y - x" },
];

/* ===================================================================== */

const DEFAULT_LANG = "en";
let lang = localStorage.getItem("lang") || DEFAULT_LANG;

const t = (key) => UI[lang][key] ?? key;
const pick = (v) => (typeof v === "string" ? v : v[lang]);

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function renderProjects() {
  const list = document.getElementById("project-list");
  list.replaceChildren();
  for (const p of PROJECTS) {
    const card = el("article", "card");
    card.append(el("span", "code", p.code), el("h3", null, pick(p.title)), el("p", null, pick(p.summary)));

    const tags = el("ul", "tags");
    for (const tag of p.tags) tags.append(el("li", null, pick(tag)));
    card.append(tags);

    if (p.repo) {
      const link = el("a", "repo", t("projects.repo"));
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
  box.replaceChildren();
  for (const { group, items } of SKILLS) {
    const col = el("div");
    col.append(el("h3", null, pick(group)));
    const ul = el("ul");
    for (const s of items) ul.append(el("li", null, s));
    col.append(ul);
    box.append(col);
  }
}

function setLanguage(next) {
  lang = UI[next] ? next : DEFAULT_LANG;
  localStorage.setItem("lang", lang);
  document.documentElement.lang = lang;
  document.title = t("doc.title");
  for (const node of document.querySelectorAll("[data-i18n]")) node.textContent = t(node.dataset.i18n);
  for (const b of document.querySelectorAll(".lang button")) b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
  renderProjects();
  renderSkills();
  sim?.refreshLabels();
}

/* ===== Demo: particles in a 2D vector field ===== */

const SPAN = 3;          // visible x range: [-SPAN, SPAN]
const N_PARTICLES = 350;
const DT = 0.012;        // RK4 time step per frame

const MATH_NAMES = ["sin", "cos", "tan", "exp", "log", "sqrt", "abs", "atan2", "PI"];

/* Turns "x^2 + sin(y)" into a function (x, y) => number.
   Only whitelisted names and math characters are accepted. */
function compile(expr) {
  const words = expr.match(/[A-Za-z_]\w*/g) || [];
  for (const w of words) {
    if (w !== "x" && w !== "y" && !MATH_NAMES.includes(w)) throw new Error(w);
  }
  if (/[^\w\s+\-*/^().,]/.test(expr)) throw new Error(expr);
  const body = expr.replace(/\^/g, "**");
  const fn = new Function("x", "y", `const {${MATH_NAMES.join(",")}} = Math; return (${body});`);
  const probe = fn(0.5, 0.25);
  if (typeof probe !== "number") throw new Error(expr);
  return fn;
}

function setupSimulation() {
  const arrows = document.getElementById("field-arrows");
  const canvas = document.getElementById("field-particles");
  const readout = document.getElementById("field-readout");
  const form = document.getElementById("field-form");
  const preset = document.getElementById("field-preset");
  const inFx = document.getElementById("field-fx");
  const inFy = document.getElementById("field-fy");
  const error = document.getElementById("field-error");
  const toggle = document.getElementById("field-toggle");
  const reset = document.getElementById("field-reset");

  const actx = arrows.getContext("2d");
  const ctx = canvas.getContext("2d");
  const css = getComputedStyle(document.documentElement);
  const cAccent = css.getPropertyValue("--accent").trim();
  const cAccent2 = css.getPropertyValue("--accent-2").trim();
  const cGrid = css.getPropertyValue("--border").trim();

  let F = (x, y) => [0, 0];
  let w = 0, h = 0, scale = 1, spanY = SPAN;
  let particles = [];
  let running = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let visible = true;
  let frame = 0;

  const toWorld = (px, py) => [(px - w / 2) / scale, -(py - h / 2) / scale];
  const toScreen = (x, y) => [w / 2 + x * scale, h / 2 - y * scale];
  const spawn = () => ({ x: (Math.random() * 2 - 1) * SPAN, y: (Math.random() * 2 - 1) * spanY, life: 60 + Math.random() * 240 });

  function rk4(p) {
    const [k1x, k1y] = F(p.x, p.y);
    const [k2x, k2y] = F(p.x + (DT / 2) * k1x, p.y + (DT / 2) * k1y);
    const [k3x, k3y] = F(p.x + (DT / 2) * k2x, p.y + (DT / 2) * k2y);
    const [k4x, k4y] = F(p.x + DT * k3x, p.y + DT * k3y);
    p.x += (DT / 6) * (k1x + 2 * k2x + 2 * k3x + k4x);
    p.y += (DT / 6) * (k1y + 2 * k2y + 2 * k3y + k4y);
  }

  function drawArrows() {
    actx.clearRect(0, 0, w, h);
    actx.strokeStyle = cGrid;
    actx.lineWidth = 1;
    actx.beginPath();
    actx.moveTo(0, h / 2); actx.lineTo(w, h / 2);
    actx.moveTo(w / 2, 0); actx.lineTo(w / 2, h);
    actx.stroke();

    const step = Math.max(24, w / 18);
    const samples = [];
    let maxMag = 0;
    for (let py = step / 2; py < h; py += step) {
      for (let px = step / 2; px < w; px += step) {
        const [fx, fy] = F(...toWorld(px, py));
        const mag = Math.hypot(fx, fy);
        if (!Number.isFinite(mag)) continue;
        maxMag = Math.max(maxMag, mag);
        samples.push([px, py, fx, fy, mag]);
      }
    }
    actx.strokeStyle = actx.fillStyle = cAccent2;
    actx.lineWidth = 1;
    for (const [px, py, fx, fy, mag] of samples) {
      if (mag === 0) continue;
      const k = mag / maxMag;
      const len = step * 0.38 * (0.35 + 0.65 * k);
      const ux = fx / mag, uy = -fy / mag;
      const x2 = px + ux * len, y2 = py + uy * len;
      actx.globalAlpha = 0.15 + 0.35 * k;
      actx.beginPath();
      actx.moveTo(px, py); actx.lineTo(x2, y2);
      actx.stroke();
      actx.beginPath();
      actx.moveTo(x2, y2);
      actx.lineTo(x2 - 3.5 * (ux - uy * 0.6), y2 - 3.5 * (uy + ux * 0.6));
      actx.lineTo(x2 - 3.5 * (ux + uy * 0.6), y2 - 3.5 * (uy - ux * 0.6));
      actx.closePath();
      actx.fill();
    }
    actx.globalAlpha = 1;
  }

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    for (const c of [arrows, canvas]) {
      c.width = w * dpr;
      c.height = h * dpr;
      c.getContext("2d").setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    scale = w / (2 * SPAN);
    spanY = h / 2 / scale;
    drawArrows();
  }

  function tick() {
    if (running && visible) {
      // Fade the previous frame to leave short trails.
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0, 0, 0, 0.12)";
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = cAccent;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        rk4(p);
        p.life--;
        const out = Math.abs(p.x) > SPAN * 1.1 || Math.abs(p.y) > spanY * 1.1;
        if (p.life <= 0 || out || !Number.isFinite(p.x) || !Number.isFinite(p.y)) {
          particles[i] = spawn();
          continue;
        }
        const [sx, sy] = toScreen(p.x, p.y);
        ctx.fillRect(sx - 1, sy - 1, 2, 2);
      }
    }
    frame = requestAnimationFrame(tick);
  }

  function resetParticles() {
    ctx.clearRect(0, 0, w, h);
    particles = Array.from({ length: N_PARTICLES }, spawn);
  }

  function apply(fxText, fyText) {
    try {
      const fx = compile(fxText);
      const fy = compile(fyText);
      F = (x, y) => [fx(x, y), fy(x, y)];
      error.textContent = "";
      drawArrows();
      resetParticles();
    } catch (e) {
      error.textContent = t("demos.error") + e.message;
    }
  }

  function refreshLabels() {
    const selected = preset.value;
    preset.replaceChildren();
    PRESETS.forEach((p, i) => preset.append(new Option(pick(p.name), String(i))));
    preset.append(new Option(t("demos.custom"), "custom"));
    preset.value = selected || "0";
    toggle.textContent = t(running ? "demos.pause" : "demos.play");
  }

  function loadPreset(i) {
    const p = PRESETS[i];
    inFx.value = p.fx;
    inFy.value = p.fy;
    apply(p.fx, p.fy);
  }

  preset.addEventListener("change", () => {
    if (preset.value !== "custom") loadPreset(Number(preset.value));
  });
  for (const input of [inFx, inFy]) input.addEventListener("input", () => { preset.value = "custom"; });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    apply(inFx.value, inFy.value);
  });
  toggle.addEventListener("click", () => {
    running = !running;
    toggle.textContent = t(running ? "demos.pause" : "demos.play");
  });
  reset.addEventListener("click", resetParticles);

  canvas.addEventListener("pointermove", (e) => {
    const r = canvas.getBoundingClientRect();
    const [x, y] = toWorld(e.clientX - r.left, e.clientY - r.top);
    const [fx, fy] = F(x, y);
    const f = (n) => (Number.isFinite(n) ? n.toFixed(2) : "—");
    readout.textContent = `F(${f(x)}, ${f(y)}) = (${f(fx)}, ${f(fy)})`;
  });

  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(canvas);

  refreshLabels();
  resize();
  loadPreset(0);
  frame = requestAnimationFrame(tick);

  return { refreshLabels };
}

let sim = null;
document.getElementById("year").textContent = new Date().getFullYear();
for (const b of document.querySelectorAll(".lang button")) b.addEventListener("click", () => setLanguage(b.dataset.lang));
sim = setupSimulation();
setLanguage(lang);
