(function () {
  const STORAGE_KEY = "apuntes_asir_progress_v1";

  const STUDY_UNITS = [
    "1-curso/iso/",
    "1-curso/redes/",
    "1-curso/bbdd/",
    "1-curso/hardware/",
    "1-curso/marcas/",
    "2-curso/sad/01-fundamentos-seguridad/",
    "2-curso/sad/02-seguridad-fisica-sai-backup/",
    "2-curso/sad/03-control-acceso-criptografia/",
    "2-curso/sad/04-amenazas-vulnerabilidades-forense/",
    "2-curso/sad/05-marco-legal-rgpd-aepd/",
    "2-curso/aso/01-scripting-bash/",
    "2-curso/aso/02-zenity-gui-scripting/",
    "2-curso/aso/03-programacion-tareas-cron-systemd/",
    "2-curso/aso/04-directorio-ldap-samba-nfs/",
    "2-curso/asgbd/01-docker-sgbd/",
    "2-curso/asgbd/02-diseno-fisico-ddl-oracle/",
    "2-curso/asgbd/03-consultas-avanzadas-joins/",
    "2-curso/asgbd/04-agrupamiento-funciones-grupo/",
    "2-curso/asgbd/05-subconsultas/",
    "2-curso/asgbd/06-dml-transacciones/",
    "2-curso/asgbd/07-administracion-oracle-plsql/",
    "2-curso/iaw/01-fundamentos-web-arquitectura-cliente-servidor/",
    "2-curso/iaw/02-protocolo-http-formularios/",
    "2-curso/iaw/03-programacion-servidor-php/",
    "2-curso/iaw/04-despliegue-servidores-web-docker/",
    "2-curso/devops/ud1-introduccion/",
    "2-curso/devops/ud2-git-markdown/",
    "2-curso/devops/ud3-monitorizacion/",
    "2-curso/sri/",
    "2-curso/ingles/"
  ];

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveProgress(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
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

  function renderUnitToggle() {
    const unit = getCurrentUnit();
    const article = document.querySelector(".md-content__inner");
    if (!unit || !article) return;

    const existing = document.getElementById("asir-study-toggle");
    if (existing) existing.remove();

    const progress = loadProgress();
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
      const current = loadProgress();
      if (current[unit]) {
        delete current[unit];
      } else {
        current[unit] = true;
      }
      saveProgress(current);
      renderUnitToggle();
    });

    box.appendChild(label);
    box.appendChild(btn);
    article.appendChild(box);
  }

  function renderDashboardProgress() {
    const widget = document.getElementById("asir-progress-widget");
    if (!widget) return;

    const progress = loadProgress();
    const completed = STUDY_UNITS.filter((u) => progress[u]).length;
    const total = STUDY_UNITS.length;
    const pct = Math.round((completed / total) * 100);

    const textEl = document.getElementById("asir-progress-text");
    const pctEl = document.getElementById("asir-progress-pct");
    const fillEl = document.getElementById("asir-progress-fill");

    if (textEl) textEl.textContent = `Progreso global de estudio: ${completed} de ${total} unidades completadas`;
    if (pctEl) pctEl.textContent = `${pct}%`;
    if (fillEl) fillEl.style.width = `${pct}%`;

    // Mark completed module links in syllabus tables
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

    const resetBtn = document.getElementById("asir-progress-reset");
    if (resetBtn && !resetBtn.dataset.bound) {
      resetBtn.dataset.bound = "1";
      resetBtn.addEventListener("click", () => {
        saveProgress({});
        renderDashboardProgress();
      });
    }
  }

  function init() {
    renderUnitToggle();
    renderDashboardProgress();
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(init);
  } else {
    document.addEventListener("DOMContentLoaded", init);
  }
})();
