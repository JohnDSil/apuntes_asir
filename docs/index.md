<div class="hero-box">
  <h1>📖 Guía de Estudio y Apuntes ASIR</h1>
  <p>Plataforma central de apuntes, laboratorios prácticos y preparación de exámenes para el ciclo formativo de grado superior en <strong>Administración de Sistemas Informáticos en Red</strong> (12 módulos · 30 unidades de estudio).</p>
</div>

<div class="dashboard-grid" markdown="1">
  <a class="dash-card" href="chuleta-maestra/">
    <span class="dash-card-title">⚡ Chuleta Maestra</span>
    <span class="dash-card-desc">Puertos TCP/UDP, rutas Linux, códigos HTTP, errores ORA-* y fórmulas.</span>
  </a>
  <a class="dash-card" href="supuestos-examen/">
    <span class="dash-card-title">🧪 Supuestos de Examen</span>
    <span class="dash-card-desc">5 supuestos prácticos integrados resueltos paso a paso.</span>
  </a>
  <a class="dash-card" href="simulador-test/">
    <span class="dash-card-title">🎯 Simulador y Flashcards</span>
    <span class="dash-card-desc">24 preguntas A/B/C/D mezclables con nota y tarjetas rápidas.</span>
  </a>
  <a class="dash-card" href="calculadoras/">
    <span class="dash-card-title">🧮 Calculadoras ASIR</span>
    <span class="dash-card-desc">Subredes IPv4 CIDR/VLSM, dimensionado de SAI y capacidad RAID.</span>
  </a>
  <a class="dash-card" href="buscador-comandos/">
    <span class="dash-card-title">🔍 Buscador de Comandos</span>
    <span class="dash-card-desc">Filtra y copia comandos de Linux, Redes, Docker, Oracle y Git.</span>
  </a>
  <a class="dash-card" href="tags/">
    <span class="dash-card-title">🏷️ Explorar por Etiquetas</span>
    <span class="dash-card-desc">Filtra los apuntes por Linux, Redes, SQL, Docker o Seguridad.</span>
  </a>
</div>

<div id="asir-progress-widget" class="progress-widget">
  <div class="progress-header">
    <span id="asir-progress-text">Progreso global de estudio: 0 de 30 unidades completadas</span>
    <span style="display:flex;align-items:center;gap:0.75rem;">
      <span id="asir-progress-pct">0%</span>
      <button id="asir-progress-reset" type="button" class="study-btn" style="padding:0.25rem 0.6rem;font-size:0.76rem;background:#475569;border-color:#475569;">Reiniciar</button>
    </span>
  </div>
  <div class="progress-track">
    <div id="asir-progress-fill" class="progress-fill"></div>
  </div>
  <div id="asir-student-stats" class="student-stats"></div>
</div>

## 🧭 Rutas de Aprendizaje Recomendadas

<div class="dashboard-grid" markdown="1">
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

## 📘 1º Curso — Fundamentos

Materias fundamentales de primer curso que sientan la base del ciclo:

<table class="syllabus-table" markdown="1">
<thead>
<tr>
<th>Módulo</th>
<th>Código</th>
<th>Contenidos y Competencias Principales</th>
<th>Área Técnica</th>
<th>Acceso</th>
</tr>
</thead>
<tbody markdown="1">
<tr markdown="1">
<td><strong>Implantación de Sistemas Operativos</strong></td>
<td><span class="tag tag-purple">ISO</span></td>
<td>Instalación de distribuciones Linux (Debian/Ubuntu) y Windows Server, sistemas de archivos, particionado LVM/GPT, gestión de usuarios, permisos y procesos.</td>
<td><span class="tag tag-blue">Sistemas</span></td>
<td markdown="span">[Ver apuntes :octicons-arrow-right-16:](1-curso/iso.md){ .module-link }</td>
</tr>
<tr markdown="1">
<td><strong>Planificación y Administración de Redes</strong></td>
<td><span class="tag tag-purple">PAR</span></td>
<td>Subnetting VLSM IPv4 e IPv6, modelo OSI y TCP/IP, cableado estructurado, conmutación en switches, configuración de VLANs y enrutamiento estático/dinámico.</td>
<td><span class="tag tag-green">Redes</span></td>
<td markdown="span">[Ver apuntes :octicons-arrow-right-16:](1-curso/redes.md){ .module-link }</td>
</tr>
<tr markdown="1">
<td><strong>Gestión de Bases de Datos</strong></td>
<td><span class="tag tag-purple">GBD</span></td>
<td>Modelado conceptual Entidad-Relación, reglas de normalización (1FN a 3FN), álgebra relacional, DDL y DML en lenguaje SQL relacional (MySQL/MariaDB).</td>
<td><span class="tag tag-purple">Bases de Datos</span></td>
<td markdown="span">[Ver apuntes :octicons-arrow-right-16:](1-curso/bbdd.md){ .module-link }</td>
</tr>
<tr markdown="1">
<td><strong>Fundamentos de Hardware</strong></td>
<td><span class="tag tag-purple">FH</span></td>
<td>Arquitectura de computadores von Neumann, buses, microprocesadores multinúcleo, tecnologías de memoria RAM, fuentes de alimentación y firmware BIOS/UEFI.</td>
<td><span class="tag tag-gray">Hardware</span></td>
<td markdown="span">[Ver apuntes :octicons-arrow-right-16:](1-curso/hardware.md){ .module-link }</td>
</tr>
<tr markdown="1">
<td><strong>Lenguajes de Marcas y Sistemas de Gestión</strong></td>
<td><span class="tag tag-purple">LMSGI</span></td>
<td>Estructura y semántica HTML5, hojas de estilo CSS3, almacenamiento estructurado con XML, validación mediante DTD y XML Schema (XSD), y consultas XPath.</td>
<td><span class="tag tag-green">Web & Marcas</span></td>
<td markdown="span">[Ver apuntes :octicons-arrow-right-16:](1-curso/marcas.md){ .module-link }</td>
</tr>
</tbody>
</table>

---

## 🚀 2º Curso — Especialización Técnica

En segundo curso se abordan las materias de especialización técnica: administración avanzada, ciberseguridad, gestión de bases de datos y desarrollo web.

<table class="syllabus-table" markdown="1">
<thead>
<tr>
<th>Módulo</th>
<th>Código</th>
<th>Contenidos Clave</th>
<th>Estado</th>
<th>Acceso</th>
</tr>
</thead>
<tbody markdown="1">
<tr markdown="1">
<td><strong>Seguridad y Alta Disponibilidad</strong></td>
<td><span class="tag tag-blue">SAD</span></td>
<td>Modelo CIDAN, dimensionado de SAIs, copias de seguridad 3-2-1, RAID, criptografía (AES/RSA/PKI), cortafuegos, análisis forense digital y marco legal RGPD/AEPD.</td>
<td><span class="tag tag-green">5 Unidades</span></td>
<td markdown="span">[Ver temario :octicons-arrow-right-16:](2-curso/sad/index.md){ .module-link }</td>
</tr>
<tr markdown="1">
<td><strong>Administración de Sistemas Operativos</strong></td>
<td><span class="tag tag-blue">ASO</span></td>
<td>Automatización en Linux con Bash scripting, interfaces gráficas con Zenity, programación de tareas (Cron/Systemd) y servicios de directorio (OpenLDAP, Samba, NFS y cuotas).</td>
<td><span class="tag tag-green">4 Unidades</span></td>
<td markdown="span">[Ver temario :octicons-arrow-right-16:](2-curso/aso/index.md){ .module-link }</td>
</tr>
<tr markdown="1">
<td><strong>Adm. Gestores de Bases de Datos</strong></td>
<td><span class="tag tag-blue">ASGBD</span></td>
<td>Despliegue de bases de datos con Docker, Oracle Database, DDL, DML, transacciones ACID, consultas multitabla (JOINs), subconsultas y procedimientos PL/SQL.</td>
<td><span class="tag tag-green">7 Unidades</span></td>
<td markdown="span">[Ver temario :octicons-arrow-right-16:](2-curso/asgbd/index.md){ .module-link }</td>
</tr>
<tr markdown="1">
<td><strong>Implantación de Aplicaciones Web</strong></td>
<td><span class="tag tag-blue">IAW</span></td>
<td>Arquitectura cliente-servidor, protocolo HTTP, formularios web, programación backend en PHP y despliegue de pilas web en contenedores Docker.</td>
<td><span class="tag tag-green">4 Unidades</span></td>
<td markdown="span">[Ver temario :octicons-arrow-right-16:](2-curso/iaw/index.md){ .module-link }</td>
</tr>
<tr markdown="1">
<td><strong>Herramientas DevOps</strong></td>
<td><span class="tag tag-blue">DEVOPS</span></td>
<td>Control de versiones profesional con Git y GitHub, flujo de trabajo colaborativo, documentación en Markdown y monitorización con Prometheus y Grafana.</td>
<td><span class="tag tag-green">3 Unidades</span></td>
<td markdown="span">[Ver temario :octicons-arrow-right-16:](2-curso/devops/index.md){ .module-link }</td>
</tr>
<tr markdown="1">
<td><strong>Servicios de Red e Internet</strong></td>
<td><span class="tag tag-blue">SRI</span></td>
<td>Servicios de infraestructura de red: servidores DNS (Bind9), asignación dinámica DHCP, servidores web (Apache/Nginx), FTP y acceso remoto seguro SSH.</td>
<td><span class="tag tag-gray">Temario</span></td>
<td markdown="span">[Ver temario :octicons-arrow-right-16:](2-curso/sri.md){ .module-link }</td>
</tr>
<tr markdown="1">
<td><strong>Inglés Profesional</strong></td>
<td><span class="tag tag-blue">ING</span></td>
<td>Vocabulario técnico de sistemas, redes y ciberseguridad, redacción de informes de incidencias, correos profesionales y documentación IT en inglés.</td>
<td><span class="tag tag-gray">Temario</span></td>
<td markdown="span">[Ver temario :octicons-arrow-right-16:](2-curso/ingles.md){ .module-link }</td>
</tr>
</tbody>
</table>

---

## 💡 Cómo Navegar por los Apuntes

- **Búsqueda global**: En cualquier momento puedes pulsar la tecla <kbd>S</kbd> o <kbd>/</kbd> para abrir el buscador y localizar comandos, conceptos o ficheros de configuración.
- **Repaso exprés antes de un examen**: Consulta la [⚡ Chuleta Maestra](chuleta-maestra.md) (puertos, rutas de Linux, códigos HTTP, errores `ORA-*` y fórmulas), practica con los [🧪 Supuestos de Examen](supuestos-examen.md) o filtra por temática en [🏷️ Etiquetas](tags.md).
- **Estructura de cada tema**: Cada unidad contiene objetivos de estudio, explicaciones teóricas con diagramas, bloques de comandos listos para copiar, avisos de examen y un test de autoevaluación final con soluciones desplegables.
