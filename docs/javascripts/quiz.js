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
    }
  ];

  function renderQuiz() {
    const root = document.getElementById("asir-quiz-root");
    if (!root) return;

    const cats = ["Todas", ...new Set(QUESTIONS.map((q) => q.cat))];
    let currentCat = "Todas";

    function draw() {
      const list = currentCat === "Todas" ? QUESTIONS : QUESTIONS.filter((q) => q.cat === currentCat);
      root.innerHTML = "";

      const toolbar = document.createElement("div");
      toolbar.className = "quiz-toolbar";

      const left = document.createElement("div");
      left.innerHTML = `<label for="quiz-cat"><strong>Filtrar por área:</strong> </label>`;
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
        currentCat = select.value;
        draw();
      });
      left.appendChild(select);

      const right = document.createElement("div");
      right.style.display = "flex";
      right.style.gap = "0.5rem";

      const checkBtn = document.createElement("button");
      checkBtn.type = "button";
      checkBtn.className = "study-btn";
      checkBtn.textContent = "Corregir Test";

      const resetBtn = document.createElement("button");
      resetBtn.type = "button";
      resetBtn.className = "study-btn";
      resetBtn.style.background = "#475569";
      resetBtn.style.borderColor = "#475569";
      resetBtn.textContent = "Reiniciar";

      right.appendChild(checkBtn);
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
        cards.push({ item, card, optsDiv, fb });
      });

      const banner = document.createElement("div");
      banner.className = "quiz-result-banner";
      root.appendChild(banner);

      checkBtn.addEventListener("click", () => {
        let hits = 0;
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
            if (chosenIdx >= 0) labels[chosenIdx].classList.add("wrong");
            fb.innerHTML = `❌ <strong>Incorrecto.</strong> ${item.exp}`;
          }
          fb.style.display = "block";
        });

        const nota = ((hits / cards.length) * 10).toFixed(1);
        banner.textContent = `Resultado: ${hits} / ${cards.length} aciertos — Nota: ${nota} / 10`;
        banner.style.display = "block";
      });

      resetBtn.addEventListener("click", draw);
    }

    draw();
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(renderQuiz);
  } else {
    document.addEventListener("DOMContentLoaded", renderQuiz);
  }
})();
