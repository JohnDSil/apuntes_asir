<div class="hero-box">
  <h1>🌐 Implantación de Aplicaciones Web (IAW)</h1>
  <p>El módulo de <strong>IAW</strong> capacita al administrador de sistemas para diseñar, configurar, desplegar y mantener servicios web dinámicos, arquitecturas cliente-servidor (LAMP/LEMP) y contenedores Docker en producción.</p>
</div>

## 🗺️ Mapa de Contenidos

El temario oficial se estructura en 4 unidades didácticas progresivas:

```mermaid
flowchart LR
    U1["UT1: Fundamentos Web<br/>(Cliente-Servidor, DNS)"] --> U2["UT2: Protocolo HTTP<br/>(Cabeceras, Formularios, GET/POST)"]
    U2 --> U3["UT3: Backend en PHP<br/>(Sintaxis, Superglobales, Seguridad)"]
    U3 --> U4["UT4: Despliegue y Docker<br/>(Apache, Nginx, Docker Compose)"]
```

---

## 📚 Unidades Didácticas de IAW

<table class="syllabus-table">
  <thead>
    <tr>
      <th>Unidad</th>
      <th>Título del Tema</th>
      <th>Conceptos y Prácticas Principales</th>
      <th>Tipo de Contenido</th>
      <th>Enlace</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>UT1</strong></td>
      <td><strong>Fundamentos Web y Arquitectura Cliente-Servidor</strong></td>
      <td>Cómo funciona la Web, ciclo de petición-respuesta, resolución DNS, estructura de una URL, separación estructura/estilo (HTML5/CSS3) y diferencias entre páginas estáticas y dinámicas.</td>
      <td><span class="tag tag-blue">Teoría Base</span></td>
      <td markdown="span">[Abrir tema :octicons-arrow-right-16:](01-fundamentos-web-arquitectura-cliente-servidor.md){ .module-link }</td>
    </tr>
    <tr>
      <td><strong>UT2</strong></td>
      <td><strong>Protocolo HTTP y Formularios Web</strong></td>
      <td>Estructura interna del mensaje HTTP (línea de petición, cabeceras, códigos de estado 2xx/3xx/4xx/5xx), formularios HTML5, atributos <code>action</code>, <code>method</code> y comparativa exhaustiva entre <code>GET</code> y <code>POST</code>.</td>
      <td><span class="tag tag-purple">Protocolo + Práctica</span></td>
      <td markdown="span">[Abrir tema :octicons-arrow-right-16:](02-protocolo-http-formularios.md){ .module-link }</td>
    </tr>
    <tr>
      <td><strong>UT3</strong></td>
      <td><strong>Programación Backend con PHP</strong></td>
      <td>Fundamentos del lenguaje PHP, arrays indexados y asociativos, variables superglobales (<code>$_GET</code>, <code>$_POST</code>, <code>$_SERVER</code>), control de sesiones y sanitización de datos contra vulnerabilidades XSS (<code>htmlspecialchars</code>).</td>
      <td><span class="tag tag-green">Backend PHP</span></td>
      <td markdown="span">[Abrir tema :octicons-arrow-right-16:](03-programacion-servidor-php.md){ .module-link }</td>
    </tr>
    <tr>
      <td><strong>UT4</strong></td>
      <td><strong>Despliegue Web y Contenedores Docker</strong></td>
      <td>Arquitecturas LAMP y LEMP, Apache con <code>mod_php</code> frente a <code>php-fpm</code>, orquestación automatizada de servicios multicontenedor con Docker Compose (WordPress + MariaDB) y volúmenes persistentes.</td>
      <td><span class="tag tag-green">Docker + Despliegue</span></td>
      <td markdown="span">[Abrir tema :octicons-arrow-right-16:](04-despliegue-servidores-web-docker.md){ .module-link }</td>
    </tr>
  </tbody>
</table>

---

## 🛠️ Entorno de Laboratorio Recomendado

- **Sistema Operativo**: Debian 12 / Ubuntu 22.04 / 24.04 LTS.
- **Servidor Web**: Apache2 y PHP 8.x (`libapache2-mod-php` y `php-fpm`).
- **Base de Datos**: MariaDB Server / MySQL.
- **Virtualización Ligera**: Docker Engine y Docker Compose plugin (`docker compose`).
