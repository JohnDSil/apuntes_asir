(function () {
  const PROGRESS_KEY = "apuntes_asir_progress_v1";
  const QUIZ_STATS_KEY = "apuntes_asir_quiz_stats_v1";
  let client = null;
  let currentUser = null;
  let currentProfile = null;

  function isConfigured() {
    const cfg = window.ASIR_SUPABASE_CONFIG;
    return Boolean(cfg && cfg.url && cfg.anonKey && typeof window.supabase !== "undefined");
  }

  function getClient() {
    if (!client && isConfigured()) {
      const cfg = window.ASIR_SUPABASE_CONFIG;
      client = window.supabase.createClient(cfg.url, cfg.anonKey);
    }
    return client;
  }

  async function pullFromCloud() {
    const sb = getClient();
    if (!sb || !currentUser) return;

    const { data: progRows } = await sb
      .from("user_progress")
      .select("unit_path, completed")
      .eq("user_id", currentUser.id)
      .eq("completed", true);

    if (Array.isArray(progRows)) {
      const map = {};
      progRows.forEach((r) => {
        map[r.unit_path] = true;
      });
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(map));
    }

    const { data: quizRows } = await sb
      .from("quiz_attempts")
      .select("score, created_at")
      .eq("user_id", currentUser.id)
      .order("created_at", { ascending: false });

    if (Array.isArray(quizRows) && quizRows.length > 0) {
      const last = Number(quizRows[0].score).toFixed(1);
      const best = Math.max(...quizRows.map((r) => Number(r.score))).toFixed(1);
      localStorage.setItem(QUIZ_STATS_KEY, JSON.stringify({ last, best }));
    }

    window.dispatchEvent(new CustomEvent("asir:cloud-synced"));
  }

  async function loadProfile() {
    const sb = getClient();
    if (!sb || !currentUser) {
      currentProfile = null;
      return;
    }
    const { data } = await sb
      .from("profiles")
      .select("id, email, full_name, role")
      .eq("id", currentUser.id)
      .single();
    currentProfile = data || null;
  }

  async function renderAdminPanel(container) {
    const sb = getClient();
    if (!sb || !currentProfile || currentProfile.role !== "admin") return;

    const adminBox = document.createElement("div");
    adminBox.className = "progress-widget";
    adminBox.style.marginTop = "1.5rem";
    adminBox.innerHTML = `<h3>🛡️ Panel de Administrador</h3><p>Cargando alumnos registrados...</p>`;
    container.appendChild(adminBox);

    const [{ data: users }, { data: allProg }, { data: allQuiz }] = await Promise.all([
      sb.from("profiles").select("id, email, full_name, role, created_at").order("created_at", { ascending: false }),
      sb.from("user_progress").select("user_id, unit_path").eq("completed", true),
      sb.from("quiz_attempts").select("user_id, score, created_at").order("created_at", { ascending: false })
    ]);

    if (!users) {
      adminBox.innerHTML = `<h3>🛡️ Panel de Administrador</h3><p>No se pudieron cargar los datos.</p>`;
      return;
    }

    const rowsHtml = users
      .map((u) => {
        const unitsDone = (allProg || []).filter((p) => p.user_id === u.id).length;
        const userQuizzes = (allQuiz || []).filter((q) => q.user_id === u.id);
        const bestScore = userQuizzes.length ? `${Math.max(...userQuizzes.map((q) => Number(q.score))).toFixed(1)}/10` : "—";
        const name = (u.full_name || "Sin nombre").replace(/</g, "&lt;");
        const email = (u.email || "").replace(/</g, "&lt;");
        return `
          <tr>
            <td><strong>${name}</strong><br><small>${email}</small></td>
            <td><span class="tag ${u.role === "admin" ? "tag-purple" : "tag-blue"}">${u.role}</span></td>
            <td><strong>${unitsDone} / 30</strong></td>
            <td>${bestScore} (${userQuizzes.length} tests)</td>
          </tr>
        `;
      })
      .join("");

    adminBox.innerHTML = `
      <h3>🛡️ Panel de Administrador (${users.length} usuarios)</h3>
      <div style="overflow-x:auto;">
        <table class="syllabus-table">
          <thead>
            <tr>
              <th>Alumno</th>
              <th>Rol</th>
              <th>Progreso</th>
              <th>Mejor Test</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    `;
  }

  async function renderAccountPage() {
    const root = document.getElementById("asir-account-root");
    if (!root) return;

    if (!isConfigured()) {
      root.innerHTML = `
        <div class="admonition info">
          <p class="admonition-title">Modo local activo (sin Supabase configurado)</p>
          <p>Ahora mismo tu progreso se guarda automáticamente en este navegador (<code>localStorage</code>). Para activar el registro de alumnos, sincronización entre dispositivos y tu panel <strong>admin</strong>, sigue los pasos de configuración en <code>supabase/schema.sql</code> y pega tus claves en <code>docs/javascripts/supabase-config.js</code>.</p>
        </div>
      `;
      return;
    }

    const sb = getClient();
    const { data: sessionData } = await sb.auth.getSession();
    currentUser = sessionData?.session?.user || null;
    await loadProfile();

    if (currentUser) {
      root.innerHTML = `
        <div class="progress-widget">
          <div class="progress-header">
            <span>👤 Sesión iniciada: <strong>${(currentProfile?.full_name || currentUser.email).replace(/</g, "&lt;")}</strong> (${currentUser.email})</span>
            <span class="tag ${currentProfile?.role === "admin" ? "tag-purple" : "tag-green"}">${currentProfile?.role || "student"}</span>
          </div>
          <p style="font-size:0.9rem;margin:0.4rem 0 0.9rem;">Tu progreso de unidades y notas del simulador se sincronizan automáticamente en la nube.</p>
          <div style="display:flex;gap:0.6rem;flex-wrap:wrap;">
            <button id="asir-sync-now" type="button" class="study-btn" style="background:#0284c7;border-color:#0284c7;">🔄 Sincronizar ahora</button>
            <button id="asir-logout-btn" type="button" class="study-btn" style="background:#475569;border-color:#475569;">Cerrar sesión</button>
          </div>
          <div id="asir-auth-msg" style="margin-top:0.7rem;font-size:0.86rem;"></div>
        </div>
      `;

      document.getElementById("asir-sync-now").addEventListener("click", async () => {
        await pullFromCloud();
        document.getElementById("asir-auth-msg").textContent = "✅ Progreso sincronizado desde Supabase.";
      });

      document.getElementById("asir-logout-btn").addEventListener("click", async () => {
        await sb.auth.signOut();
        currentUser = null;
        currentProfile = null;
        renderAccountPage();
      });

      await renderAdminPanel(root);
      return;
    }

    root.innerHTML = `
      <div class="courses-grid">
        <div class="calc-box">
          <h3>🔑 Iniciar Sesión</h3>
          <form id="asir-login-form" style="display:flex;flex-direction:column;gap:0.65rem;">
            <input id="login-email" class="quiz-select" type="email" placeholder="Correo electrónico" required>
            <input id="login-pass" class="quiz-select" type="password" placeholder="Contraseña" required>
            <button type="submit" class="study-btn">Entrar</button>
          </form>
          <div id="login-msg" style="margin-top:0.6rem;font-size:0.85rem;"></div>
        </div>

        <div class="calc-box">
          <h3>📝 Registro de Alumno</h3>
          <form id="asir-signup-form" style="display:flex;flex-direction:column;gap:0.65rem;">
            <input id="reg-name" class="quiz-select" type="text" placeholder="Nombre y apellidos" required>
            <input id="reg-email" class="quiz-select" type="email" placeholder="Correo electrónico" required>
            <input id="reg-pass" class="quiz-select" type="password" minlength="6" placeholder="Contraseña (mín. 6 caracteres)" required>
            <button type="submit" class="study-btn" style="background:#059669;border-color:#059669;">Crear cuenta</button>
          </form>
          <div id="reg-msg" style="margin-top:0.6rem;font-size:0.85rem;"></div>
        </div>
      </div>
    `;

    document.getElementById("asir-login-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = document.getElementById("login-email").value.trim();
      const password = document.getElementById("login-pass").value;
      const msg = document.getElementById("login-msg");
      const { data, error } = await sb.auth.signInWithPassword({ email, password });
      if (error) {
        msg.innerHTML = `<span style="color:#ef4444;">${error.message}</span>`;
        return;
      }
      currentUser = data.user;
      await loadProfile();
      await pullFromCloud();
      renderAccountPage();
    });

    document.getElementById("asir-signup-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const fullName = document.getElementById("reg-name").value.trim();
      const email = document.getElementById("reg-email").value.trim();
      const password = document.getElementById("reg-pass").value;
      const msg = document.getElementById("reg-msg");
      const { error } = await sb.auth.signUp({
        email,
        password,
        options: { data: { full_name: fullName } }
      });
      if (error) {
        msg.innerHTML = `<span style="color:#ef4444;">${error.message}</span>`;
        return;
      }
      msg.innerHTML = `<span style="color:#10b981;">✅ Cuenta creada. Revisa tu correo para confirmar o inicia sesión si la confirmación está desactivada.</span>`;
    });
  }

  // Listen to progress and quiz events for live cloud sync
  window.addEventListener("asir:progress-changed", async (e) => {
    const sb = getClient();
    if (!sb || !currentUser) return;
    const { action, unit } = e.detail || {};
    if (action === "reset") {
      await sb.from("user_progress").delete().eq("user_id", currentUser.id);
    } else if (action === "set" && unit) {
      await sb.from("user_progress").upsert({ user_id: currentUser.id, unit_path: unit, completed: true });
    } else if (action === "unset" && unit) {
      await sb.from("user_progress").delete().eq("user_id", currentUser.id).eq("unit_path", unit);
    }
  });

  window.addEventListener("asir:quiz-graded", async (e) => {
    const sb = getClient();
    if (!sb || !currentUser) return;
    const { area, score, hits, total } = e.detail || {};
    await sb.from("quiz_attempts").insert({
      user_id: currentUser.id,
      area: area || "Todas",
      score: Number(score),
      hits: Number(hits),
      total_questions: Number(total)
    });
  });

  let sessionBootstrapped = false;

  async function init() {
    if (!sessionBootstrapped && isConfigured()) {
      sessionBootstrapped = true;
      const sb = getClient();
      const { data } = await sb.auth.getSession();
      currentUser = data?.session?.user || null;
      if (currentUser) {
        await loadProfile();
      }
    }
    if (document.getElementById("asir-account-root")) {
      renderAccountPage();
    }
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(init);
  } else {
    document.addEventListener("DOMContentLoaded", init);
  }
})();
