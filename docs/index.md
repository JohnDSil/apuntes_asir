---
hide:
  - navigation
  - toc
---

<div class="hero-box">
  <h1>📖 Plataforma de Estudio ASIR</h1>
  <p>Apuntes estructurados, laboratorios prácticos, simulador de examen, calculadoras y seguimiento de progreso para el ciclo superior de <strong>Administración de Sistemas Informáticos en Red</strong>.</p>
  <div class="hero-pills">
    <span class="hero-pill">📚 12 Módulos</span>
    <span class="hero-pill">📝 30 Unidades</span>
    <span class="hero-pill">🎯 60 Preguntas + 24 Flashcards</span>
    <span class="hero-pill">🧪 8 Supuestos Resueltos</span>
    <span class="hero-pill">🧮 5 Calculadoras</span>
  </div>
</div>

<div id="asir-progress-widget" class="progress-widget">
  <div class="progress-header">
    <span id="asir-progress-text">Progreso global de estudio: 0 de 30 unidades completadas</span>
    <span style="display:flex;align-items:center;gap:0.75rem;">
      <span id="asir-progress-pct">0%</span>
      <button id="asir-progress-reset" type="button" class="study-btn" style="padding:0.25rem 0.65rem;font-size:0.76rem;background:#475569;border-color:#475569;">Reiniciar</button>
    </span>
  </div>
  <div class="progress-track">
    <div id="asir-progress-fill" class="progress-fill"></div>
  </div>
  <div id="asir-student-stats" class="student-stats"></div>
</div>

## 🛠️ Herramientas de Estudio y Práctica

<div class="dashboard-grid">
  <a class="dash-card" href="simulador-test/">
    <span class="dash-card-title">🎯 Simulador y Flashcards</span>
    <span class="dash-card-desc">Simulacro cronometrado (15 min), repaso de fallos y tarjetas rápidas.</span>
  </a>
  <a class="dash-card" href="calculadoras/">
    <span class="dash-card-title">🧮 Calculadoras ASIR</span>
    <span class="dash-card-desc">Subredes IPv4 CIDR/VLSM, SAI, RAID y permisos chmod/umask.</span>
  </a>
  <a class="dash-card" href="buscador-comandos/">
    <span class="dash-card-title">🔍 Buscador de Comandos</span>
    <span class="dash-card-desc">Filtra y copia 46 comandos de Linux, Redes, Docker, Oracle y Git.</span>
  </a>
  <a class="dash-card" href="supuestos-examen/">
    <span class="dash-card-title">🧪 Supuestos de Examen</span>
    <span class="dash-card-desc">8 supuestos prácticos integrados resueltos paso a paso.</span>
  </a>
  <a class="dash-card" href="puertos-protocolos/">
    <span class="dash-card-title">🌐 Puertos y Protocolos</span>
    <span class="dash-card-desc">Tabla filtrable de puertos TCP/UDP, capa OSI y ficheros en Linux.</span>
  </a>
  <a class="dash-card" href="troubleshooting/">
    <span class="dash-card-title">🩺 Troubleshooting ASIR</span>
    <span class="dash-card-desc">Diagnóstico rápido de errores típicos (ORA-*, Bind9, SSH, Docker).</span>
  </a>
  <a class="dash-card" href="laboratorios/">
    <span class="dash-card-title">🐳 Laboratorios Prácticos</span>
    <span class="dash-card-desc">Entornos Docker Compose descargables para practicar en 1 minuto.</span>
  </a>
  <a class="dash-card" href="chuleta-maestra/">
    <span class="dash-card-title">⚡ Chuleta Maestra</span>
    <span class="dash-card-desc">Puertos TCP/UDP, rutas Linux, códigos HTTP, errores ORA-* y fórmulas.</span>
  </a>
  <a class="dash-card" href="tags/">
    <span class="dash-card-title">🏷️ Explorar por Etiquetas</span>
    <span class="dash-card-desc">Filtra los apuntes por Linux, Redes, SQL, Docker o Seguridad.</span>
  </a>
  <a class="dash-card" href="cuenta/">
    <span class="dash-card-title">👤 Mi Cuenta / Sync</span>
    <span class="dash-card-desc">Acceso de alumnos, progreso en la nube y panel administrador.</span>
  </a>
</div>

---

## 🎓 Catálogo de Módulos

=== "🚀 2º Curso — Especialización"
    <div class="courses-grid">
      <a class="course-card" data-module-id="sad" href="2-curso/sad/">
        <div class="course-card-top">
          <span class="tag tag-blue">SAD</span>
          <span class="course-card-count">0 / 5 unidades</span>
        </div>
        <div class="course-card-title">🛡️ Seguridad y Alta Disponibilidad</div>
        <div class="course-card-desc">CIDAN, dimensionado de SAIs, copias 3-2-1, RAID, criptografía (AES/RSA/PKI), cortafuegos, forense y RGPD/AEPD.</div>
        <div class="course-progress-track"><div class="course-progress-fill"></div></div>
        <div class="course-card-cta">Entrar al módulo →</div>
      </a>
      <a class="course-card" data-module-id="aso" href="2-curso/aso/">
        <div class="course-card-top">
          <span class="tag tag-blue">ASO</span>
          <span class="course-card-count">0 / 4 unidades</span>
        </div>
        <div class="course-card-title">💻 Administración de Sistemas Operativos</div>
        <div class="course-card-desc">Bash scripting, Zenity GUI, Cron/Anacron/Systemd Timers, OpenLDAP, Samba (SMB), NFS y cuotas de disco.</div>
        <div class="course-progress-track"><div class="course-progress-fill"></div></div>
        <div class="course-card-cta">Entrar al módulo →</div>
      </a>
      <a class="course-card" data-module-id="asgbd" href="2-curso/asgbd/">
        <div class="course-card-top">
          <span class="tag tag-blue">ASGBD</span>
          <span class="course-card-count">0 / 7 unidades</span>
        </div>
        <div class="course-card-title">🗄️ Adm. Gestores de Bases de Datos</div>
        <div class="course-card-desc">Docker con MariaDB/Oracle, DDL, JOINs, GROUP BY/HAVING, subconsultas, transacciones ACID y programación PL/SQL.</div>
        <div class="course-progress-track"><div class="course-progress-fill"></div></div>
        <div class="course-card-cta">Entrar al módulo →</div>
      </a>
      <a class="course-card" data-module-id="iaw" href="2-curso/iaw/">
        <div class="course-card-top">
          <span class="tag tag-blue">IAW</span>
          <span class="course-card-count">0 / 4 unidades</span>
        </div>
        <div class="course-card-title">🌐 Implantación de Aplicaciones Web</div>
        <div class="course-card-desc">Arquitectura cliente-servidor, protocolo HTTP, formularios HTML, backend seguro en PHP/PDO y despliegue con Docker.</div>
        <div class="course-progress-track"><div class="course-progress-fill"></div></div>
        <div class="course-card-cta">Entrar al módulo →</div>
      </a>
      <a class="course-card" data-module-id="devops" href="2-curso/devops/">
        <div class="course-card-top">
          <span class="tag tag-blue">DEVOPS</span>
          <span class="course-card-count">0 / 3 unidades</span>
        </div>
        <div class="course-card-title">♾️ Herramientas DevOps</div>
        <div class="course-card-desc">Cultura CI/CD, flujo profesional con Git y GitHub, documentación Markdown y monitorización con Prometheus y Grafana.</div>
        <div class="course-progress-track"><div class="course-progress-fill"></div></div>
        <div class="course-card-cta">Entrar al módulo →</div>
      </a>
      <a class="course-card" data-module-id="sri" href="2-curso/sri/">
        <div class="course-card-top">
          <span class="tag tag-blue">SRI</span>
          <span class="course-card-count">0 / 1 unidad</span>
        </div>
        <div class="course-card-title">📡 Servicios de Red e Internet</div>
        <div class="course-card-desc">DNS Bind9 (zonas completas), DHCP, VirtualHosts HTTPS (Apache/Nginx), SSH/SFTP, Correo (SPF/DKIM/DMARC) y Proxy.</div>
        <div class="course-progress-track"><div class="course-progress-fill"></div></div>
        <div class="course-card-cta">Entrar al módulo →</div>
      </a>
      <a class="course-card" data-module-id="ingles" href="2-curso/ingles/">
        <div class="course-card-top">
          <span class="tag tag-blue">ING</span>
          <span class="course-card-count">0 / 1 unidad</span>
        </div>
        <div class="course-card-title">🗣️ Inglés Profesional</div>
        <div class="course-card-desc">Vocabulario técnico IT, redacción de incidencias (ticketing) y plantillas de correos profesionales.</div>
        <div class="course-progress-track"><div class="course-progress-fill"></div></div>
        <div class="course-card-cta">Entrar al módulo →</div>
      </a>
    </div>

=== "📘 1º Curso — Fundamentos"
    <div class="courses-grid">
      <a class="course-card" data-unit-path="1-curso/iso/" href="1-curso/iso/">
        <div class="course-card-top">
          <span class="tag tag-purple">ISO</span>
          <span class="course-card-count">Pendiente</span>
        </div>
        <div class="course-card-title">🐧 Implantación de Sistemas Operativos</div>
        <div class="course-card-desc">MBR/GPT, LVM, usuarios y permisos Linux (SUID/SGID/Sticky), procesos, Active Directory y PowerShell.</div>
        <div class="course-progress-track"><div class="course-progress-fill"></div></div>
        <div class="course-card-cta">Ver apuntes →</div>
      </a>
      <a class="course-card" data-unit-path="1-curso/redes/" href="1-curso/redes/">
        <div class="course-card-top">
          <span class="tag tag-purple">PAR</span>
          <span class="course-card-count">Pendiente</span>
        </div>
        <div class="course-card-title">🌐 Planificación y Adm. de Redes</div>
        <div class="course-card-desc">OSI y TCP/IP, RFC 1918, cálculo CIDR, ejercicio resuelto VLSM, VLANs 802.1Q y Cisco IOS.</div>
        <div class="course-progress-track"><div class="course-progress-fill"></div></div>
        <div class="course-card-cta">Ver apuntes →</div>
      </a>
      <a class="course-card" data-unit-path="1-curso/bbdd/" href="1-curso/bbdd/">
        <div class="course-card-top">
          <span class="tag tag-purple">GBD</span>
          <span class="course-card-count">Pendiente</span>
        </div>
        <div class="course-card-title">💾 Gestión de Bases de Datos</div>
        <div class="course-card-desc">Diagramas E/R, paso a relacional, normalización (1FN–3FN) y fundamentos de SQL (DDL y DML).</div>
        <div class="course-progress-track"><div class="course-progress-fill"></div></div>
        <div class="course-card-cta">Ver apuntes →</div>
      </a>
      <a class="course-card" data-unit-path="1-curso/hardware/" href="1-curso/hardware/">
        <div class="course-card-top">
          <span class="tag tag-purple">FH</span>
          <span class="course-card-count">Pendiente</span>
        </div>
        <div class="course-card-title">🛠️ Fundamentos de Hardware</div>
        <div class="course-card-desc">Arquitectura von Neumann, jerarquía de memoria (ECC), HDD/SSD/NVMe, RAID, BIOS/UEFI y fuentes PSU.</div>
        <div class="course-progress-track"><div class="course-progress-fill"></div></div>
        <div class="course-card-cta">Ver apuntes →</div>
      </a>
      <a class="course-card" data-unit-path="1-curso/marcas/" href="1-curso/marcas/">
        <div class="course-card-top">
          <span class="tag tag-purple">LMSGI</span>
          <span class="course-card-count">Pendiente</span>
        </div>
        <div class="course-card-title">🏷️ Lenguajes de Marcas (LMSGI)</div>
        <div class="course-card-desc">HTML5 semántico, Box Model CSS3, XML bien formado vs válido (DTD/XSD), consultas XPath y JSON.</div>
        <div class="course-progress-track"><div class="course-progress-fill"></div></div>
        <div class="course-card-cta">Ver apuntes →</div>
      </a>
    </div>

---

## 🧭 Rutas de Aprendizaje Recomendadas

<div class="dashboard-grid">
  <a class="dash-card" href="2-curso/aso/">
    <span class="dash-card-title">🐧 Ruta Sysadmin Linux</span>
    <span class="dash-card-desc">ISO → Bash Scripting → Zenity → Cron/Systemd → LDAP, Samba y NFS.</span>
  </a>
  <a class="dash-card" href="2-curso/sad/">
    <span class="dash-card-title">🛡️ Ruta Redes y Ciberseguridad</span>
    <span class="dash-card-desc">PAR/VLSM → SRI (DNS/DHCP/HTTPS/SSH) → SAD (CIDAN, SAI, RAID, RGPD).</span>
  </a>
  <a class="dash-card" href="2-curso/asgbd/">
    <span class="dash-card-title">🗄️ Ruta Datos, Web y DevOps</span>
    <span class="dash-card-desc">GBD → ASGBD (Docker/Oracle/PL-SQL) → IAW (HTTP/PHP) → Git y Prometheus.</span>
  </a>
</div>
