(function () {
  const QUESTIONS = [
    {
      cat: "Redes",
      q: "¿Cuántas direcciones de host útiles ofrece una subred con máscara /27?",
      opts: ["14", "30", "32", "62"],
      ans: 1,
      exp: "Con /27 quedan 5 bits de host (32 - 27 = 5). 2^5 - 2 = 30 direcciones útiles."
    },
    {
      cat: "Redes",
      q: "¿Qué registro DNS de una zona inversa traduce una IPv4 a nombre de dominio?",
      opts: ["A", "CNAME", "PTR", "MX"],
      ans: 2,
      exp: "El registro PTR (Pointer) resuelve direcciones IP hacia nombres de dominio en zonas in-addr.arpa."
    },
    {
      cat: "Redes",
      q: "¿Qué protocolo y puerto utiliza por defecto OpenVPN en el diseño estándar de laboratorio?",
      opts: ["TCP 22", "UDP 1194", "TCP 445", "UDP 53"],
      ans: 1,
      exp: "OpenVPN utiliza por defecto el puerto 1194/UDP para el túnel cifrado."
    },
    {
      cat: "Redes",
      q: "¿Qué estándar etiqueta las tramas de varias VLANs sobre un enlace trunk?",
      opts: ["IEEE 802.3af", "IEEE 802.1Q", "IEEE 802.11ax", "RFC 1918"],
      ans: 1,
      exp: "IEEE 802.1Q inserta una etiqueta de 4 bytes en la trama Ethernet para identificar la VLAN."
    },
    {
      cat: "Linux",
      q: "Un directorio compartido tiene permisos 2770. ¿Qué indica el dígito 2 inicial?",
      opts: ["Sticky Bit", "SUID", "SGID (herencia de grupo)", "Solo lectura"],
      ans: 2,
      exp: "El 2 en permisos especiales corresponde a SGID; en un directorio hace que los archivos nuevos hereden su grupo."
    },
    {
      cat: "Linux",
      q: "¿Por qué un script llamado /etc/cron.daily/backup.sh no se ejecuta en Debian/Ubuntu?",
      opts: [
        "Porque cron.daily solo admite scripts en Python",
        "Porque run-parts ignora archivos con punto en el nombre",
        "Porque /etc/cron.daily requiere extensión .cron",
        "Porque solo root puede usar archivos .sh"
      ],
      ans: 1,
      exp: "run-parts ignora silenciosamente los ficheros con extensión (.sh, .py). Debe llamarse 'backup' y tener +x."
    },
    {
      cat: "Linux",
      q: "¿Qué comando verifica la sintaxis de /etc/samba/smb.conf antes de recargar el servicio?",
      opts: ["smbcheck", "testparm", "samba-tool test", "named-checkconf"],
      ans: 1,
      exp: "testparm analiza /etc/samba/smb.conf e informa de errores de sintaxis y parámetros efectivos."
    },
    {
      cat: "Linux",
      q: "¿Qué directiva en un archivo .timer de systemd recupera ejecuciones perdidas si el equipo estuvo apagado?",
      opts: ["Restart=always", "Persistent=true", "WantedBy=multi-user.target", "OnBootSec=0"],
      ans: 1,
      exp: "Persistent=true hace que systemd lance el servicio al arrancar si se perdió la última ventana programada."
    },
    {
      cat: "Linux",
      q: "¿Por qué en Bash falla 'while IFS=\":\" read -r USER UID GID'?",
      opts: [
        "Porque IFS no puede ser ':'",
        "Porque UID es una variable readonly reservada de Bash",
        "Porque read solo admite 2 variables",
        "Porque falta sudo delante de read"
      ],
      ans: 1,
      exp: "UID es una variable de solo lectura en Bash; debe usarse otro nombre como USER_ID."
    },
    {
      cat: "Bases de Datos",
      q: "En Oracle, ¿qué error indica que una subconsulta escalar con '=' ha devuelto más de una fila?",
      opts: ["ORA-00937", "ORA-01403", "ORA-01427", "ORA-01950"],
      ans: 2,
      exp: "ORA-01427: single-row subquery returns more than one row."
    },
    {
      cat: "Bases de Datos",
      q: "Si una subconsulta usada con NOT IN devuelve un valor NULL, ¿qué ocurre con la consulta principal?",
      opts: [
        "Ignora el NULL automáticamente",
        "Puede devolver 0 filas porque la comparación resulta en UNKNOWN",
        "Lanza un error de sintaxis ORA-00934",
        "Convierte el NULL en 0"
      ],
      ans: 1,
      exp: "Cualquier comparación con NULL evalúa a UNKNOWN. Con NOT IN conviene filtrar IS NOT NULL o usar NOT EXISTS."
    },
    {
      cat: "Bases de Datos",
      q: "Tras crear un usuario en Oracle con GRANT connect, resource, recibe ORA-01950 al crear tablas. ¿Qué falta?",
      opts: [
        "GRANT SYSDBA",
        "ALTER USER ... QUOTA UNLIMITED ON USERS",
        "SET SERVEROUTPUT ON",
        "COMMIT"
      ],
      ans: 1,
      exp: "El rol RESOURCE no otorga cuota automática en el tablespace USERS; hay que asignarla con ALTER USER ... QUOTA."
    },
    {
      cat: "Bases de Datos",
      q: "¿Qué diferencia hay entre DELETE y TRUNCATE respecto a las transacciones?",
      opts: [
        "TRUNCATE es DML y admite ROLLBACK siempre",
        "DELETE es DML (permite ROLLBACK); TRUNCATE es DDL (COMMIT implícito)",
        "Ambos son idénticos internamente",
        "DELETE borra la estructura de la tabla"
      ],
      ans: 1,
      exp: "DELETE registra fila a fila y permite ROLLBACK; TRUNCATE desasigna páginas de golpe como DDL."
    },
    {
      cat: "Seguridad",
      q: "Disponemos de 4 discos de 4 TB en RAID 6. ¿Cuál es la capacidad útil y la tolerancia a fallos?",
      opts: [
        "12 TB útiles y tolera 1 disco",
        "8 TB útiles y tolera hasta 2 discos",
        "16 TB útiles y tolera 0 discos",
        "8 TB útiles y tolera 1 disco"
      ],
      ans: 1,
      exp: "En RAID 6 la capacidad útil es (N - 2) * S = (4 - 2) * 4 TB = 8 TB, y tolera el fallo simultáneo de hasta 2 discos."
    },
    {
      cat: "Seguridad",
      q: "¿Cuál es el plazo máximo para notificar una brecha de datos personales a la AEPD (Art. 33 RGPD)?",
      opts: ["24 horas", "48 horas", "72 horas", "1 mes"],
      ans: 2,
      exp: "El Responsable del Tratamiento debe notificar la brecha a la AEPD en un máximo de 72 horas desde que tiene constancia."
    },
    {
      cat: "Seguridad",
      q: "¿Qué diferencia a un IDS de un IPS en seguridad perimetral?",
      opts: [
        "El IDS cifra el tráfico y el IPS no",
        "El IDS solo detecta y alerta; el IPS detecta y bloquea activamente",
        "El IPS solo funciona en capa 2",
        "No existe diferencia técnica entre ambos"
      ],
      ans: 1,
      exp: "Un IDS es pasivo (monitoriza y genera alertas), mientras que un IPS actúa en línea bloqueando conexiones maliciosas."
    },
    {
      cat: "Seguridad",
      q: "¿Qué tipo de SAI garantiza 0 ms de tiempo de transferencia en caso de corte eléctrico?",
      opts: ["SAI Offline / Standby", "SAI Line-Interactive", "SAI Online de doble conversión", "Regleta con fusible"],
      ans: 2,
      exp: "El SAI Online de doble conversión (VFI) alimenta continuamente la carga desde el inversor (0 ms de conmutación)."
    },
    {
      cat: "Seguridad",
      q: "¿Qué registro DNS firma criptográficamente los correos salientes para demostrar integridad y origen?",
      opts: ["PTR", "DKIM", "CNAME", "SRV"],
      ans: 1,
      exp: "DKIM firma el correo con clave privada y publica la clave pública en un registro TXT del DNS."
    },
    {
      cat: "Web y DevOps",
      q: "¿Qué código HTTP se recomienda devolver tras procesar un POST para evitar reenvíos duplicados al pulsar F5 (patrón PRG)?",
      opts: ["200 OK", "302 Found (redirección a GET)", "405 Method Not Allowed", "502 Bad Gateway"],
      ans: 1,
      exp: "El patrón Post/Redirect/Get responde al POST con una redirección 302 hacia una página de confirmación por GET."
    },
    {
      cat: "Web y DevOps",
      q: "En Git, ¿qué comando descarga los cambios remotos al repositorio local (.git) sin modificar tu directorio de trabajo?",
      opts: ["git pull", "git fetch", "git merge", "git checkout"],
      ans: 1,
      exp: "git fetch actualiza las referencias remotas en .git sin tocar tus archivos ni hacer merge; git pull sí fusiona en el directorio de trabajo."
    },
    {
      cat: "Web y DevOps",
      q: "En un formulario HTML, ¿qué atributo de <input> es obligatorio para que el navegador envíe el campo al servidor PHP?",
      opts: ["id", "class", "name", "placeholder"],
      ans: 2,
      exp: "El atributo id sirve para CSS/JS/<label>, pero el servidor solo recibe los campos que tienen atributo name."
    },
    {
      cat: "Web y DevOps",
      q: "En Docker Compose, ¿qué diferencia hay entre 'docker compose down' y 'docker compose down -v'?",
      opts: [
        "No hay ninguna diferencia",
        "down conserva los volúmenes de datos; down -v los elimina",
        "down -v solo reinicia la red",
        "down borra las imágenes descargadas"
      ],
      ans: 1,
      exp: "Añadir -v elimina los volúmenes nombrados declarados en el compose, borrando los datos persistentes."
    },
    {
      cat: "Web y DevOps",
      q: "¿Qué función de PHP debes usar al imprimir datos de usuario en HTML para prevenir ataques XSS?",
      opts: ["trim()", "stripslashes()", "htmlspecialchars()", "var_dump()"],
      ans: 2,
      exp: "htmlspecialchars($texto, ENT_QUOTES, 'UTF-8') convierte <, >, ', \" y & en entidades HTML seguras."
    },
    {
      cat: "Web y DevOps",
      q: "¿Qué herramienta de monitorización recolecta métricas mediante scraping (pull) y las consulta con PromQL?",
      opts: ["Nagios", "Prometheus", "Grafana", "Zenity"],
      ans: 1,
      exp: "Prometheus almacena series temporales mediante scraping periódico y usa PromQL; Grafana es la capa visual."
    }
  ];

  const FLASHCARDS = [
    { front: "Puerto DNS (consultas y transferencias)", back: "53/UDP (consultas) y 53/TCP (transferencias de zona)" },
    { front: "Puertos DHCP (Servidor / Cliente)", back: "67/UDP (Servidor) y 68/UDP (Cliente) — Ciclo DORA" },
    { front: "Validar sintaxis de Bind9", back: "named-checkconf y named-checkzone <zona> <fichero>" },
    { front: "Error ORA-01950 en Oracle", back: "Usuario sin cuota en tablespace USERS (ALTER USER ... QUOTA UNLIMITED ON USERS)" },
    { front: "Error ORA-00934 vs ORA-00937", back: "00934: función de grupo en WHERE (usar HAVING) | 00937: falta columna en GROUP BY" },
    { front: "Capacidad útil RAID 5 vs RAID 6", back: "RAID 5: (N - 1) × S (tolera 1 fallo) | RAID 6: (N - 2) × S (tolera 2 fallos)" },
    { front: "Regla 3-2-1 de Backups", back: "3 copias · 2 soportes físicos distintos · 1 copia externa cifrada" },
    { front: "Plazo máximo brecha AEPD (RGPD)", back: "72 horas desde que se tiene constancia (Art. 33 RGPD)" },
    { front: "Validar Samba / Apache / Nginx / SSH", back: "testparm · apache2ctl configtest · nginx -t · sshd -t" },
    { front: "Diferencia git fetch vs git pull", back: "git fetch descarga sin tocar tu carpeta; git pull descarga y fusiona en tu rama" }
  ];

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function saveQuizStats(notaNum) {
    const KEY = "apuntes_asir_quiz_stats_v1";
    try {
      const raw = localStorage.getItem(KEY);
      const data = raw ? JSON.parse(raw) : {};
      const n = Number(notaNum);
      data.last = n.toFixed(1);
      data.best = data.best !== undefined ? Math.max(Number(data.best), n).toFixed(1) : n.toFixed(1);
      localStorage.setItem(KEY, JSON.stringify(data));
    } catch {
      // ignore storage errors
    }
  }

  function renderQuiz() {
    const root = document.getElementById("asir-quiz-root");
    if (!root) return;

    const cats = ["Todas", ...new Set(QUESTIONS.map((q) => q.cat))];
    let currentCat = "Todas";
    let currentList = QUESTIONS.slice();
    let timerId = null;
    let remainingSec = 0;

    function stopTimer() {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
    }

    function formatTime(sec) {
      const m = String(Math.floor(sec / 60)).padStart(2, "0");
      const s = String(sec % 60).padStart(2, "0");
      return `${m}:${s}`;
    }

    function setCategory(cat) {
      currentCat = cat;
      currentList = cat === "Todas" ? QUESTIONS.slice() : QUESTIONS.filter((q) => q.cat === cat);
    }

    function draw() {
      stopTimer();
      const list = currentList;
      root.innerHTML = "";

      const toolbar = document.createElement("div");
      toolbar.className = "quiz-toolbar";

      const left = document.createElement("div");
      left.style.display = "flex";
      left.style.flexWrap = "wrap";
      left.style.alignItems = "center";
      left.style.gap = "0.5rem";
      left.innerHTML = `<label for="quiz-cat"><strong>Área (${list.length} preg.):</strong></label>`;
      const select = document.createElement("select");
      select.id = "quiz-cat";
      select.className = "quiz-select";
      cats.forEach((c) => {
        const opt = document.createElement("option");
        opt.value = c;
        opt.textContent = c;
        if (c === currentCat) opt.selected = true;
        select.appendChild(opt);
      });
      select.addEventListener("change", () => {
        setCategory(select.value);
        draw();
      });
      left.appendChild(select);

      const timerBadge = document.createElement("span");
      timerBadge.className = "stat-pill";
      timerBadge.style.display = "none";
      left.appendChild(timerBadge);

      const right = document.createElement("div");
      right.style.display = "flex";
      right.style.flexWrap = "wrap";
      right.style.gap = "0.45rem";

      const timerBtn = document.createElement("button");
      timerBtn.type = "button";
      timerBtn.className = "study-btn";
      timerBtn.style.background = "#7c3aed";
      timerBtn.style.borderColor = "#7c3aed";
      timerBtn.textContent = "⏱️ Simulacro 15:00";

      const shuffleBtn = document.createElement("button");
      shuffleBtn.type = "button";
      shuffleBtn.className = "study-btn";
      shuffleBtn.style.background = "#0284c7";
      shuffleBtn.style.borderColor = "#0284c7";
      shuffleBtn.textContent = "🔀 Mezclar";

      const checkBtn = document.createElement("button");
      checkBtn.type = "button";
      checkBtn.className = "study-btn";
      checkBtn.textContent = "Corregir Test";

      const retryWrongBtn = document.createElement("button");
      retryWrongBtn.type = "button";
      retryWrongBtn.className = "study-btn";
      retryWrongBtn.style.background = "#d97706";
      retryWrongBtn.style.borderColor = "#d97706";
      retryWrongBtn.style.display = "none";

      const resetBtn = document.createElement("button");
      resetBtn.type = "button";
      resetBtn.className = "study-btn";
      resetBtn.style.background = "#475569";
      resetBtn.style.borderColor = "#475569";
      resetBtn.textContent = "Reiniciar";

      right.appendChild(timerBtn);
      right.appendChild(shuffleBtn);
      right.appendChild(checkBtn);
      right.appendChild(retryWrongBtn);
      right.appendChild(resetBtn);
      toolbar.appendChild(left);
      toolbar.appendChild(right);
      root.appendChild(toolbar);

      const cards = [];
      list.forEach((item, idx) => {
        const card = document.createElement("div");
        card.className = "quiz-card";
        const h4 = document.createElement("h4");
        h4.textContent = `${idx + 1}. [${item.cat}] ${item.q}`;
        card.appendChild(h4);

        const optsDiv = document.createElement("div");
        optsDiv.className = "quiz-options";

        item.opts.forEach((optText, oi) => {
          const lbl = document.createElement("label");
          lbl.className = "quiz-option";
          const inp = document.createElement("input");
          inp.type = "radio";
          inp.name = `q_${idx}`;
          inp.value = String(oi);
          const span = document.createElement("span");
          span.textContent = optText;
          lbl.appendChild(inp);
          lbl.appendChild(span);
          optsDiv.appendChild(lbl);
        });

        const fb = document.createElement("div");
        fb.className = "quiz-feedback";
        card.appendChild(optsDiv);
        card.appendChild(fb);
        root.appendChild(card);
        cards.push({ item, optsDiv, fb });
      });

      const banner = document.createElement("div");
      banner.className = "quiz-result-banner";
      root.appendChild(banner);

      function gradeAll() {
        stopTimer();
        let hits = 0;
        const wrongItems = [];
        cards.forEach(({ item, optsDiv, fb }, idx) => {
          const labels = optsDiv.querySelectorAll("label.quiz-option");
          labels.forEach((l) => l.classList.remove("correct", "wrong"));
          const chosen = optsDiv.querySelector(`input[name="q_${idx}"]:checked`);
          const chosenIdx = chosen ? Number(chosen.value) : -1;

          labels[item.ans].classList.add("correct");
          if (chosenIdx === item.ans) {
            hits++;
            fb.innerHTML = `✅ <strong>Correcto.</strong> ${item.exp}`;
          } else {
            wrongItems.push(item);
            if (chosenIdx >= 0) labels[chosenIdx].classList.add("wrong");
            fb.innerHTML = `❌ <strong>Incorrecto.</strong> ${item.exp}`;
          }
          fb.style.display = "block";
        });

        const nota = (hits / cards.length) * 10;
        saveQuizStats(nota);
        window.dispatchEvent(new CustomEvent("asir:quiz-graded", {
          detail: { area: currentCat, score: nota.toFixed(1), hits, total: cards.length }
        }));
        banner.textContent = `Resultado: ${hits} / ${cards.length} aciertos — Nota: ${nota.toFixed(1)} / 10`;
        banner.style.display = "block";

        if (wrongItems.length > 0) {
          retryWrongBtn.textContent = `🔁 Repasar fallos (${wrongItems.length})`;
          retryWrongBtn.style.display = "inline-block";
          retryWrongBtn.onclick = () => {
            currentList = wrongItems;
            draw();
          };
        } else {
          retryWrongBtn.style.display = "none";
        }
      }

      timerBtn.addEventListener("click", () => {
        stopTimer();
        remainingSec = 15 * 60;
        timerBadge.style.display = "inline-block";
        timerBadge.textContent = `⏱️ ${formatTime(remainingSec)}`;
        timerBtn.disabled = true;
        timerBtn.style.opacity = "0.6";
        timerId = setInterval(() => {
          remainingSec--;
          timerBadge.textContent = `⏱️ ${formatTime(Math.max(0, remainingSec))}`;
          if (remainingSec <= 0) {
            gradeAll();
          }
        }, 1000);
      });

      shuffleBtn.addEventListener("click", () => {
        currentList = shuffleArray(currentList);
        draw();
      });

      checkBtn.addEventListener("click", gradeAll);

      resetBtn.addEventListener("click", () => {
        setCategory(currentCat);
        draw();
      });
    }

    draw();
  }

  function renderFlashcards() {
    const fcRoot = document.getElementById("asir-flashcards-root");
    if (!fcRoot) return;

    let idx = 0;
    let flipped = false;

    function drawCard() {
      const item = FLASHCARDS[idx];
      fcRoot.innerHTML = `
        <div class="flashcard ${flipped ? "flipped" : ""}" id="fc-card" title="Haz clic para voltear">
          <div class="flashcard-kicker">${flipped ? "RESPUESTA" : "CONCEPTO / PREGUNTA"} (${idx + 1} / ${FLASHCARDS.length})</div>
          <div class="flashcard-body">${flipped ? item.back : item.front}</div>
          <div class="flashcard-hint">Haz clic en la tarjeta para ${flipped ? "ver la pregunta" : "ver la respuesta"}</div>
        </div>
        <div class="fc-controls">
          <button type="button" class="study-btn" id="fc-prev" style="background:#475569;border-color:#475569;">← Anterior</button>
          <button type="button" class="study-btn" id="fc-flip">🔄 Voltear</button>
          <button type="button" class="study-btn" id="fc-next">Siguiente →</button>
        </div>
      `;

      document.getElementById("fc-card").addEventListener("click", () => {
        flipped = !flipped;
        drawCard();
      });
      document.getElementById("fc-flip").addEventListener("click", () => {
        flipped = !flipped;
        drawCard();
      });
      document.getElementById("fc-prev").addEventListener("click", () => {
        idx = (idx - 1 + FLASHCARDS.length) % FLASHCARDS.length;
        flipped = false;
        drawCard();
      });
      document.getElementById("fc-next").addEventListener("click", () => {
        idx = (idx + 1) % FLASHCARDS.length;
        flipped = false;
        drawCard();
      });
    }

    drawCard();
  }

  function init() {
    renderQuiz();
    renderFlashcards();
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(init);
  } else {
    document.addEventListener("DOMContentLoaded", init);
  }
})();
