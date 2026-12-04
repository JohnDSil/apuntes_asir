<div class="hero-box">
  <h1>📖 1º Curso — Fundamentos de ASIR</h1>
  <p>El primer curso del ciclo sienta las bases técnicas indispensables para cualquier administrador de sistemas y redes: sistemas operativos cliente y servidor, conmutación y enrutamiento, modelado y consultas de bases de datos, hardware interno y lenguajes estructurados.</p>
</div>

## 🗺️ Mapa de Contenidos de 1º Curso

```mermaid
flowchart TD
    subgraph Sistemas ["Sistemas y Hardware"]
        ISO["Implantación de SO (ISO)<br/>Linux Debian/Ubuntu y Windows Server"]
        FH["Fundamentos de Hardware (FH)<br/>Arquitectura interna, RAM, CPU, BIOS"]
    end

    subgraph RedesWeb ["Redes y Datos"]
        PAR["Planificación y Adm. de Redes (PAR)<br/>Subnetting IPv4/IPv6, VLANs, Routing"]
        GBD["Gestión de Bases de Datos (GBD)<br/>Modelo E/R, Normalización, SQL"]
        LMSGI["Lenguajes de Marcas (LMSGI)<br/>HTML5, CSS3, XML, XSD, XPath"]
    end

    ISO --- PAR
    FH --- ISO
    PAR --- GBD
    GBD --- LMSGI
```

---

## 📚 Módulos Troncales de 1º Curso

<table class="syllabus-table">
  <thead>
    <tr>
      <th>Módulo</th>
      <th>Código</th>
      <th>Contenidos y Competencias Principales</th>
      <th>Área Técnica</th>
      <th>Acceso</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Implantación de Sistemas Operativos</strong></td>
      <td><span class="tag tag-purple">ISO</span></td>
      <td>Instalación de distribuciones Linux (Debian/Ubuntu) y Windows Server, sistemas de archivos, particionado LVM/GPT, gestión de usuarios, permisos y procesos.</td>
      <td><span class="tag tag-blue">Sistemas</span></td>
      <td markdown="span">[Ver apuntes :octicons-arrow-right-16:](iso.md){ .module-link }</td>
    </tr>
    <tr>
      <td><strong>Planificación y Administración de Redes</strong></td>
      <td><span class="tag tag-purple">PAR</span></td>
      <td>Subnetting VLSM IPv4 e IPv6, modelo OSI y TCP/IP, cableado estructurado, conmutación en switches, configuración de VLANs y enrutamiento estático/dinámico.</td>
      <td><span class="tag tag-green">Redes</span></td>
      <td markdown="span">[Ver apuntes :octicons-arrow-right-16:](redes.md){ .module-link }</td>
    </tr>
    <tr>
      <td><strong>Gestión de Bases de Datos</strong></td>
      <td><span class="tag tag-purple">GBD</span></td>
      <td>Modelado conceptual Entidad-Relación, reglas de normalización (1FN a 3FN), álgebra relacional, DDL y DML en lenguaje SQL relacional (MySQL/MariaDB).</td>
      <td><span class="tag tag-purple">Bases de Datos</span></td>
      <td markdown="span">[Ver apuntes :octicons-arrow-right-16:](bbdd.md){ .module-link }</td>
    </tr>
    <tr>
      <td><strong>Fundamentos de Hardware</strong></td>
      <td><span class="tag tag-purple">FH</span></td>
      <td>Arquitectura de computadores von Neumann, buses, microprocesadores multinúcleo, tecnologías de memoria RAM, fuentes de alimentación y firmware BIOS/UEFI.</td>
      <td><span class="tag tag-gray">Hardware</span></td>
      <td markdown="span">[Ver apuntes :octicons-arrow-right-16:](hardware.md){ .module-link }</td>
    </tr>
    <tr>
      <td><strong>Lenguajes de Marcas y Sistemas de Gestión de Información</strong></td>
      <td><span class="tag tag-purple">LMSGI</span></td>
      <td>Estructura y semántica HTML5, hojas de estilo CSS3, almacenamiento estructurado con XML, validación mediante DTD y XML Schema (XSD), y consultas XPath.</td>
      <td><span class="tag tag-green">Web & Marcas</span></td>
      <td markdown="span">[Ver apuntes :octicons-arrow-right-16:](marcas.md){ .module-link }</td>
    </tr>
  </tbody>
</table>

---

## 💡 Orientaciones para el Estudiante de 1º

1. **Prioriza PAR e ISO**: Son las dos asignaturas con mayor carga horaria y sientan las bases directas para Servicios de Red (SRI) y Administración de SO (ASO) de segundo.
2. **Domina el Subnetting**: La división en subredes IPv4 mediante máscaras de longitud variable (VLSM) es una destreza obligatoria que se exige tanto en PAR como en los módulos avanzados de segundo.
3. **Practica SQL desde el primer día**: El modelado relacional y las consultas SQL de GBD son la base imprescindible para el módulo de ASGBD en segundo curso.
