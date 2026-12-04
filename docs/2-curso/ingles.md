---
tags:
  - Inglés
  - Documentación
---

# Inglés Profesional

<span class="badge badge-theory">2º ASIR</span>
<span class="badge badge-practice">Vocabulario IT &amp; Ticketing</span>

Vocabulario técnico en inglés para administración de sistemas, redes y ciberseguridad, redacción de partes de incidencias (*ticketing*), correos profesionales e interpretación de documentación oficial.

---

## 🎯 Objetivos de Estudio

- [x] Dominar la terminología técnica habitual en manuales, logs y consolas en inglés.
- [x] Redactar **informes de incidencias** claros (síntoma, causa raíz, solución aplicada).
- [x] Escribir correos formales a usuarios, proveedores y soporte técnico (*vendors*).

---

## 1. Vocabulario Técnico Esencial (IT Glossary)

| Término en inglés | Significado en español | Contexto habitual |
| :--- | :--- | :--- |
| **Troubleshooting** | Resolución / diagnóstico de problemas | *"Network troubleshooting with `ping` and `traceroute`"* |
| **Downtime / Uptime** | Tiempo de inactividad / Tiempo operativo | *"Scheduled maintenance will cause 10 minutes of downtime"* |
| **Bottleneck** | Cuello de botella | *"Disk I/O is the main bottleneck on this server"* |
| **Throughput / Bandwidth** | Rendimiento efectivo / Ancho de banda | *"Low throughput due to packet loss"* |
| **Failover / Redundancy** | Conmutación por fallo / Redundancia | *"Automatic failover to the secondary firewall"* |
| **Deployment / Rollback** | Despliegue / Reversión a versión anterior | *"Perform a rollback if the update fails"* |
| **Outage** | Caída o interrupción del servicio | *"Power outage in the server room"* |
| **Workaround** | Solución temporal | *"Apply a temporary workaround until the patch is released"* |

---

## 2. Redacción de Incidencias (*Incident Reporting &amp; Ticketing*)

En un sistema de tickets (GLPI, Jira, ServiceNow) un parte técnico debe ser breve, objetivo y cronológico:

- **Summary / Subject:** *Web server unreachable (HTTP 502 Bad Gateway)*
- **Impact:** *Corporate portal unavailable for external users since 09:15 CET.*
- **Root Cause:** *The `php8.2-fpm` service stopped after a configuration syntax error.*
- **Resolution:** *Fixed `/etc/php/8.2/fpm/pool.d/www.conf`, validated syntax, and restarted the service.*
- **Preventive Action:** *Added automated configuration check before service reload.*

---

## 3. Frases Útiles para Correos Profesionales

- **Abrir un ticket con soporte:**
    - *"We are experiencing an intermittent connection drop on port 443. Please find the relevant log entries attached."*
- **Notificar un mantenimiento programado:**
    - *"Please be advised that scheduled maintenance will take place on Sunday from 02:00 to 03:00 UTC. Brief service interruptions may occur."*
- **Confirmar resolución:**
    - *"The issue has been resolved and all services are operating normally. Please let us know if you need any further assistance."*

---

## ❓ Test de Autoevaluación

??? question "¿Qué diferencia hay en inglés técnico entre un *workaround* y una *permanent fix* (o *root-cause resolution*)?"
    **Respuesta**: Un ***workaround*** es una solución provisional para esquivar el problema y recuperar el servicio rápido, mientras que una ***permanent fix*** corrige la causa raíz definitiva del fallo.

??? question "Traduce al español técnico: *'The storage array suffered a sudden outage due to a failed power supply, triggering an automatic failover.'*"
    **Respuesta**: *"La cabina de almacenamiento sufrió una caída repentina debido a una fuente de alimentación averiada, activando una conmutación por fallo automática."*
