(function () {
  const STORAGE_KEY = "apuntes_asir_progress_v1";
  const QUIZ_STATS_KEY = "apuntes_asir_quiz_stats_v1";

  const MODULES = [
    {
      id: "1-curso",
      label: "1º Curso",
      units: [
        "1-curso/iso/",
        "1-curso/redes/",
        "1-curso/bbdd/",
        "1-curso/hardware/",
        "1-curso/marcas/"
      ]
    },
    {
      id: "sad",
      label: "SAD",
      units: [
        "2-curso/sad/01-fundamentos-seguridad/",
        "2-curso/sad/02-seguridad-fisica-sai-backup/",
        "2-curso/sad/03-control-acceso-criptografia/",
        "2-curso/sad/04-amenazas-vulnerabilidades-forense/",
        "2-curso/sad/05-marco-legal-rgpd-aepd/"
      ]
    },
    {
      id: "aso",
      label: "ASO",
      units: [
        "2-curso/aso/01-scripting-bash/",
        "2-curso/aso/02-zenity-gui-scripting/",
        "2-curso/aso/03-programacion-tareas-cron-systemd/",
        "2-curso/aso/04-directorio-ldap-samba-nfs/"
      ]
    },
    {
      id: "asgbd",
      label: "ASGBD",
      units: [
        "2-curso/asgbd/01-docker-sgbd/",
        "2-curso/asgbd/02-diseno-fisico-ddl-oracle/",
        "2-curso/asgbd/03-consultas-avanzadas-joins/",
        "2-curso/asgbd/04-agrupamiento-funciones-grupo/",
        "2-curso/asgbd/05-subconsultas/",
        "2-curso/asgbd/06-dml-transacciones/",
        "2-curso/asgbd/07-administracion-oracle-plsql/"
      ]
    },
    {
      id: "iaw",
      label: "IAW",
      units: [
        "2-curso/iaw/01-fundamentos-web-arquitectura-cliente-servidor/",
        "2-curso/iaw/02-protocolo-http-formularios/",
        "2-curso/iaw/03-programacion-servidor-php/",
        "2-curso/iaw/04-despliegue-servidores-web-docker/"
      ]
    },
    {
      id: "devops",
      label: "DevOps",
      units: [
        "2-curso/devops/ud1-introduccion/",
        "2-curso/devops/ud2-git-markdown/",
        "2-curso/devops/ud3-monitorizacion/"
      ]
    },
    {
      id: "sri",
      label: "SRI",
      units: ["2-curso/sri/"]
    },
    {
      id: "ingles",
      label: "Inglés",
      units: ["2-curso/ingles/"]
    }
  ];

  const STUDY_UNITS = MODULES.flatMap((m) => m.units);

  function loadJSON(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveJSON(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch {
      // ignore storage errors
    }
  }

  function getCurrentUnit() {
    const p = window.location.pathname;
    for (const unit of STUDY_UNITS) {
      if (p.endsWith("/" + unit) || p.endsWith("/" + unit + "index.html")) {
        return unit;
      }
    }
    return null;
  }

  function getCurrentModuleHub() {
    const p = window.location.pathname;
    if (p.endsWith("/1-curso/") || p.endsWith("/1-curso/index.html")) return "1-curso";
    for (const mod of MODULES) {
      if (mod.id === "1-curso") continue;
      if (p.endsWith(`/2-curso/${mod.id}/`) || p.endsWith(`/2-curso/${mod.id}/index.html`)) {
        return mod.id;
      }
    }
    return null;
  }

  function renderUnitToggle() {
    const unit = getCurrentUnit();
    const article = document.querySelector(".md-content__inner");
    if (!unit || !article) return;

    const existing = document.getElementById("asir-study-toggle");
    if (existing) existing.remove();

    const progress = loadJSON(STORAGE_KEY);
    const isDone = Boolean(progress[unit]);

    const box = document.createElement("div");
    box.id = "asir-study-toggle";
    box.className = "study-complete-box";

    const label = document.createElement("span");
    label.textContent = isDone
      ? "✅ Has marcado esta unidad como estudiada."
      : "📌 ¿Ya has repasado este tema y su autoevaluación?";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "study-btn" + (isDone ? " done" : "");
    btn.textContent = isDone ? "Tema completado (desmarcar)" : "Marcar como estudiado";

    btn.addEventListener("click", () => {
      const current = loadJSON(STORAGE_KEY);
      let action = "set";
      if (current[unit]) {
        delete current[unit];
        action = "unset";
      } else {
        current[unit] = true;
      }
      saveJSON(STORAGE_KEY, current);
      window.dispatchEvent(new CustomEvent("asir:progress-changed", { detail: { action, unit } }));
      renderUnitToggle();
    });

    box.appendChild(label);
    box.appendChild(btn);
    article.appendChild(box);
  }

  function renderDashboardProgress() {
    const progress = loadJSON(STORAGE_KEY);
    const quizStats = loadJSON(QUIZ_STATS_KEY);

    // 1. Home dashboard global progress + stats
    const widget = document.getElementById("asir-progress-widget");
    if (widget) {
      const completed = STUDY_UNITS.filter((u) => progress[u]).length;
      const total = STUDY_UNITS.length;
      const pct = Math.round((completed / total) * 100);

      const textEl = document.getElementById("asir-progress-text");
      const pctEl = document.getElementById("asir-progress-pct");
      const fillEl = document.getElementById("asir-progress-fill");
      const statsEl = document.getElementById("asir-student-stats");

      if (textEl) textEl.textContent = `Progreso global de estudio: ${completed} de ${total} unidades completadas`;
      if (pctEl) pctEl.textContent = `${pct}%`;
      if (fillEl) fillEl.style.width = `${pct}%`;

      if (statsEl) {
        const best = quizStats.best !== undefined ? `${quizStats.best}/10` : "Sin intentos";
        const last = quizStats.last !== undefined ? `${quizStats.last}/10` : "—";
        const modBadges = MODULES.filter((m) => m.units.length > 1)
          .map((m) => {
            const done = m.units.filter((u) => progress[u]).length;
            return `<span class="stat-pill">${m.label}: <strong>${done}/${m.units.length}</strong></span>`;
          })
          .join("");
        statsEl.innerHTML = `${modBadges}<span class="stat-pill">🏆 Mejor test: <strong>${best}</strong></span><span class="stat-pill">🕒 Último test: <strong>${last}</strong></span>`;
      }

      const resetBtn = document.getElementById("asir-progress-reset");
      if (resetBtn && !resetBtn.dataset.bound) {
        resetBtn.dataset.bound = "1";
        resetBtn.addEventListener("click", () => {
          saveJSON(STORAGE_KEY, {});
          window.dispatchEvent(new CustomEvent("asir:progress-changed", { detail: { action: "reset" } }));
          renderDashboardProgress();
        });
      }
    }

    // 2. Module hub progress banner (inside 1-curso, sad, aso, asgbd, iaw, devops index)
    const modId = getCurrentModuleHub();
    const article = document.querySelector(".md-content__inner");
    if (modId && article) {
      const mod = MODULES.find((m) => m.id === modId);
      if (mod) {
        const prev = document.getElementById("asir-mod-progress");
        if (prev) prev.remove();
        const done = mod.units.filter((u) => progress[u]).length;
        const pct = Math.round((done / mod.units.length) * 100);
        const div = document.createElement("div");
        div.id = "asir-mod-progress";
        div.className = "progress-widget";
        div.innerHTML = `
          <div class="progress-header">
            <span>Progreso en ${mod.label}: ${done} de ${mod.units.length} unidades completadas</span>
            <span>${pct}%</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        `;
        const hero = article.querySelector(".hero-box");
        if (hero && hero.nextSibling) {
          article.insertBefore(div, hero.nextSibling);
        }
      }
    }

    // 3. Update Course Cards on Home Dashboard
    document.querySelectorAll(".course-card[data-module-id]").forEach((card) => {
      const id = card.getAttribute("data-module-id");
      const mod = MODULES.find((m) => m.id === id);
      if (!mod) return;
      const done = mod.units.filter((u) => progress[u]).length;
      const total = mod.units.length;
      const pct = Math.round((done / total) * 100);
      const countEl = card.querySelector(".course-card-count");
      const fillEl = card.querySelector(".course-progress-fill");
      if (countEl) countEl.textContent = `${done} / ${total} unidades (${pct}%)`;
      if (fillEl) fillEl.style.width = `${pct}%`;
    });

    document.querySelectorAll(".course-card[data-unit-path]").forEach((card) => {
      const unitPath = card.getAttribute("data-unit-path");
      const isDone = Boolean(progress[unitPath]);
      const countEl = card.querySelector(".course-card-count");
      const fillEl = card.querySelector(".course-progress-fill");
      if (countEl) countEl.textContent = isDone ? "Completado ✅" : "Pendiente";
      if (fillEl) fillEl.style.width = isDone ? "100%" : "0%";
    });

    // 4. Mark completed unit links in syllabus tables
    document.querySelectorAll("a.module-link").forEach((a) => {
      const href = a.getAttribute("href") || "";
      const clean = href.replace(/^\.\//, "");
      const doneBadge = a.querySelector(".asir-done-mark");
      const isDone = STUDY_UNITS.some((u) => clean.endsWith(u) && progress[u]);
      if (isDone && !doneBadge) {
        a.insertAdjacentHTML("beforeend", ' <span class="asir-done-mark" title="Estudiado">✅</span>');
      } else if (!isDone && doneBadge) {
        doneBadge.remove();
      }
    });
  }

  const POMO_KEY = "apuntes_asir_pomodoro_v1";
  let pomoInterval = null;

  function renderPomodoro(container) {
    if (!container || container.querySelector(".asir-pomo-bar")) return;
    const bar = document.createElement("div");
    bar.className = "asir-pomo-bar";
    bar.style.cssText = "display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-top:0.55rem;padding-top:0.5rem;border-top:1px dashed var(--md-default-fg-color--lighter);font-size:0.82rem;";
    bar.innerHTML = `
      <span>⏱️ <strong>Pomodoro:</strong></span>
      <span class="asir-pomo-time" style="font-family:var(--md-code-font-family,monospace);font-weight:700;font-size:0.92rem;">25:00</span>
      <span class="asir-pomo-mode" style="opacity:0.8;">(Estudio)</span>
      <button type="button" class="study-btn asir-pomo-toggle" style="padding:0.2rem 0.55rem;font-size:0.74rem;">Iniciar</button>
      <button type="button" class="study-btn asir-pomo-switch" style="padding:0.2rem 0.55rem;font-size:0.74rem;background:#475569;border-color:#475569;">25m / 5m</button>
      <button type="button" class="study-btn asir-pomo-reset" style="padding:0.2rem 0.55rem;font-size:0.74rem;background:#64748b;border-color:#64748b;">Reiniciar</button>
    `;
    container.appendChild(bar);

    const timeEl = bar.querySelector(".asir-pomo-time");
    const modeEl = bar.querySelector(".asir-pomo-mode");
    const toggleBtn = bar.querySelector(".asir-pomo-toggle");
    const switchBtn = bar.querySelector(".asir-pomo-switch");
    const resetBtn = bar.querySelector(".asir-pomo-reset");

    function getState() {
      const def = { mode: "work", remaining: 25 * 60, running: false, lastTick: Date.now() };
      const st = Object.assign(def, loadJSON(POMO_KEY));
      if (st.running) {
        const elapsed = Math.floor((Date.now() - st.lastTick) / 1000);
        st.remaining = Math.max(0, st.remaining - elapsed);
        st.lastTick = Date.now();
        if (st.remaining === 0) st.running = false;
        saveJSON(POMO_KEY, st);
      }
      return st;
    }

    function paint() {
      const st = getState();
      const mm = String(Math.floor(st.remaining / 60)).padStart(2, "0");
      const ss = String(st.remaining % 60).padStart(2, "0");
      timeEl.textContent = `${mm}:${ss}`;
      modeEl.textContent = st.mode === "work" ? "(Estudio)" : "(Descanso)";
      toggleBtn.textContent = st.running ? "Pausar" : "Iniciar";
    }

    toggleBtn.addEventListener("click", () => {
      const st = getState();
      st.running = !st.running;
      st.lastTick = Date.now();
      saveJSON(POMO_KEY, st);
      paint();
    });

    switchBtn.addEventListener("click", () => {
      const st = getState();
      st.mode = st.mode === "work" ? "break" : "work";
      st.remaining = st.mode === "work" ? 25 * 60 : 5 * 60;
      st.running = false;
      st.lastTick = Date.now();
      saveJSON(POMO_KEY, st);
      paint();
    });

    resetBtn.addEventListener("click", () => {
      const st = getState();
      st.remaining = st.mode === "work" ? 25 * 60 : 5 * 60;
      st.running = false;
      st.lastTick = Date.now();
      saveJSON(POMO_KEY, st);
      paint();
    });

    if (pomoInterval) clearInterval(pomoInterval);
    pomoInterval = setInterval(paint, 1000);
    paint();
  }

  function init() {
    renderUnitToggle();
    renderDashboardProgress();
    const dashWidget = document.getElementById("asir-progress-widget");
    if (dashWidget) renderPomodoro(dashWidget);
  }

  window.addEventListener("asir:cloud-synced", init);

  if (typeof document$ !== "undefined") {
    document$.subscribe(init);
  } else {
    document.addEventListener("DOMContentLoaded", init);
  }
})();
