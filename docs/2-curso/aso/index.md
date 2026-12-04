<div class="hero-box">
  <h1>💻 Administración de Sistemas Operativos (ASO)</h1>
  <p>El módulo de <strong>ASO</strong> profundiza en la gestión avanzada de servidores y puestos de trabajo Linux, automatización de tareas con scripts en Bash, creación de interfaces de usuario y programación de servicios con Cron y Systemd.</p>
</div>

## 🗺️ Mapa de Contenidos

El temario se organiza en 4 unidades didácticas progresivas:

```mermaid
flowchart LR
    U1["UT1: Scripting en Bash<br/>(Variables, Control, Funciones)"] --> U2["UT2: Interfaces con Zenity<br/>(Diálogos GTK, Formularios)"]
    U2 --> U3["UT3: Programación de Tareas<br/>(at, cron, anacron, systemd timers)"]
    U3 --> U4["UT4: Directorio y Red<br/>(OpenLDAP, Samba, NFS, Cuotas)"]
```

---

## 📚 Unidades Didácticas de ASO

<table class="syllabus-table" markdown="1">
<thead>
<tr>
<th>Unidad</th>
<th>Título del Tema</th>
<th>Conceptos y Prácticas Principales</th>
<th>Tipo de Contenido</th>
<th>Enlace</th>
</tr>
</thead>
<tbody markdown="1">
<tr markdown="1">
<td><strong>UT1</strong></td>
<td><strong>Scripting en Bash y Automatización CLI</strong></td>
<td>Shebang, permisos, depuración de scripts (<code>-x</code>, <code>-v</code>), variables de entorno, operaciones aritméticas, estructuras condicionales (<code>if</code>, <code>case</code>), bucles (<code>for</code>, <code>while</code>, <code>until</code>), menús <code>select</code>, funciones y cajas de diálogo TUI con <code>dialog</code>.</td>
<td><span class="tag tag-blue">Bash Scripting</span></td>
<td markdown="span">[Abrir tema :octicons-arrow-right-16:](01-scripting-bash.md){ .module-link }</td>
</tr>
<tr markdown="1">
<td><strong>UT2</strong></td>
<td><strong>Scripting Gráfico con Zenity</strong></td>
<td>Creación de interfaces gráficas GTK para scripts: diálogos de entrada, cajas de texto informativas, avisos de advertencia/error, formularios con <code>--forms</code>, selección de archivos, calendarios, barras de progreso y notificaciones de escritorio.</td>
<td><span class="tag tag-purple">GUI Scripting</span></td>
<td markdown="span">[Abrir tema :octicons-arrow-right-16:](02-zenity-gui-scripting.md){ .module-link }</td>
</tr>
<tr markdown="1">
<td><strong>UT3</strong></td>
<td><strong>Programación de Tareas (Cron, Anacron, Systemd)</strong></td>
<td>Planificación de ejecuciones únicas con <code>at</code>/<code>atd</code>, tareas periódicas con el demonio <code>cron</code> y tablas <code>crontab</code>, sincronización de equipos discontinuos con <code>anacron</code>, y servicios y temporizadores modernos mediante <strong>Systemd User Timers</strong>.</td>
<td><span class="tag tag-green">Automatización</span></td>
<td markdown="span">[Abrir tema :octicons-arrow-right-16:](03-programacion-tareas-cron-systemd.md){ .module-link }</td>
</tr>
<tr markdown="1">
<td><strong>UT4</strong></td>
<td><strong>Directorio, Compartición en Red y Cuotas</strong></td>
<td>Administración de identidades con <strong>OpenLDAP</strong> (DIT/LDIF), carpetas compartidas multiplataforma con <strong>Samba (SMB)</strong>, exportaciones <strong>NFS</strong> y control de espacio con <strong>cuotas de disco</strong>.</td>
<td><span class="tag tag-blue">Servicios en Red</span></td>
<td markdown="span">[Abrir tema :octicons-arrow-right-16:](04-directorio-ldap-samba-nfs.md){ .module-link }</td>
</tr>
</tbody>
</table>

---

## 🛠️ Entorno de Laboratorio Recomendado

- **Sistema Base**: Debian 12 / Ubuntu 22.04 / 24.04 LTS.
- **Intérprete**: GNU Bash (`/bin/bash`).
- **Paquetes clave**: `cron`, `at`, `anacron`, `zenity`, `dialog`, `bc`, `tree`.
- **Servicios activos**: `atd.service` y `cron.service`.
