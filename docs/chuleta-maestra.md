---
tags:
  - Examen
  - Referencia
---

# ⚡ Chuleta Maestra — Referencia Rápida ASIR

Página de consulta rápida para repasar antes de exámenes prácticos y teóricos: puertos estándar, rutas de configuración en Debian/Ubuntu, códigos HTTP, errores `ORA-*` de Oracle y fórmulas clave.

---

## 1. Puertos TCP / UDP Más Preguntados

| Puerto | Protocolo | Servicio | Cifrado |
| :---: | :---: | :--- | :---: |
| `20 / 21` | TCP | FTP (datos / control) | ❌ Texto claro |
| `22` | TCP | **SSH / SFTP / SCP** | ✅ Cifrado |
| `23` | TCP | Telnet | ❌ Texto claro |
| `25` | TCP | SMTP (correo saliente) | Opcional (STARTTLS) |
| `53` | UDP / TCP | **DNS** (consultas / transferencias de zona) | — (DoT 853 / DoH 443) |
| `67 / 68` | UDP | **DHCP** (servidor `67` / cliente `68`) | — |
| `80` | TCP | **HTTP** (Web sin cifrar) | ❌ Texto claro |
| `443` | TCP | **HTTPS** (HTTP sobre TLS) | ✅ Cifrado |
| `445` | TCP | **SMB / CIFS** (carpetas compartidas) | Negociable |
| `1194` | UDP | **OpenVPN** (por defecto) | ✅ Cifrado |
| `1521` | TCP | **Oracle Database** (Listener) | Opcional |
| `3306` | TCP | **MySQL / MariaDB** | Opcional (TLS) |
| `5432` | TCP | PostgreSQL | Opcional (TLS) |
| `9090` | TCP | Prometheus | — |
| `3000` | TCP | Grafana | — |

---

## 2. Rutas de Configuración Clave (Debian / Ubuntu)

| Servicio / Área | Ruta en el sistema | Para qué sirve |
| :--- | :--- | :--- |
| **Usuarios / Grupos** | `/etc/passwd`, `/etc/shadow`, `/etc/group` | Cuentas, hashes de contraseñas y grupos |
| **Política de contraseñas** | `/etc/security/pwquality.conf`, `/etc/security/faillock.conf` | Complejidad y bloqueo por intentos fallidos |
| **SSH Servidor** | `/etc/ssh/sshd_config` | `PermitRootLogin no`, `PasswordAuthentication no` |
| **Bind9 (DNS)** | `/etc/bind/named.conf.options`, `/etc/bind/named.conf.local` | Forwarders, ACLs y declaración de zonas |
| **ISC-DHCP** | `/etc/dhcp/dhcpd.conf` | Subredes, rangos dinámicos y reservas MAC |
| **Apache2** | `/etc/apache2/sites-available/`, `/etc/apache2/ports.conf` | VirtualHosts y puertos de escucha |
| **Nginx** | `/etc/nginx/sites-available/`, `/etc/nginx/nginx.conf` | Server blocks y proxy inverso |
| **Cron de sistema** | `/etc/crontab`, `/etc/cron.d/`, `/etc/cron.daily/` | Tareas periódicas (sin extensión en `run-parts`) |
| **Systemd units** | `/etc/systemd/system/` | `.service` y `.timer` personalizados |
| **Logs del sistema** | `/var/log/syslog`, `/var/log/auth.log` | Diagnóstico general y autenticaciones (`journalctl`) |

---

## 3. Códigos de Estado HTTP Esenciales

| Rango / Código | Significado | Causa habitual |
| :---: | :--- | :--- |
| **`200 OK`** | Éxito | Recurso servido correctamente |
| **`201 Created`** | Creado | Recurso nuevo insertado (APIs REST) |
| **`301 / 302`** | Redirección | `301` permanente (HTTP $\rightarrow$ HTTPS); `302` temporal (patrón PRG) |
| **`400 Bad Request`** | Error cliente | Petición mal formada |
| **`401 / 403`** | Acceso denegado | `401` falta autenticación; `403` autenticado pero sin permisos |
| **`404 Not Found`** | No encontrado | Ruta o archivo inexistente en el servidor |
| **`405 Method Not Allowed`** | Método prohibido | Enviar `GET` a un endpoint que exige `POST` |
| **`500 Internal Server Error`** | Error servidor | Fallo de sintaxis o excepción en PHP / backend |
| **`502 Bad Gateway`** | Pasarela caída | Nginx/Apache no consigue respuesta de PHP-FPM o contenedor |
| **`503 Service Unavailable`** | No disponible | Servicio caído, sobrecargado o en mantenimiento |

---

## 4. Errores `ORA-*` Frecuentes en Oracle Database

| Código | Causa exacta | Solución |
| :--- | :--- | :--- |
| **`ORA-00001`** | Violación de restricción `UNIQUE` / `PRIMARY KEY` | Evitar duplicados o capturar `DUP_VAL_ON_INDEX` |
| **`ORA-00934`** | Función de grupo (`AVG`, `COUNT`) usada en `WHERE` | Mover la condición agregada al `HAVING` |
| **`ORA-00937`** | Columna en `SELECT` fuera de `GROUP BY` | Añadir la columna a la cláusula `GROUP BY` |
| **`ORA-01403`** | `SELECT ... INTO` no devuelve filas | Capturar `NO_DATA_FOUND` en PL/SQL |
| **`ORA-01422`** | `SELECT ... INTO` devuelve más de 1 fila | Ajustar `WHERE` o capturar `TOO_MANY_ROWS` / usar cursor |
| **`ORA-01427`** | Subconsulta escalar (`=`, `>`) devuelve varias filas | Usar `IN`, `ANY`, `ALL` o limitar la subconsulta |
| **`ORA-01950`** | Usuario sin cuota en tablespace `USERS` | `ALTER USER u QUOTA UNLIMITED ON USERS;` |
| **`ORA-02292`** | Intento de borrar padre con filas hijas (`FK`) | Borrar hijas antes, usar `ON DELETE CASCADE` o capturar `-2292` |

---

## 5. Fórmulas Rápidas de Cálculo (Redes y SAD)

- **Subredes y hosts IPv4:** Subredes = $2^n$ | Hosts útiles = $2^h - 2$
- **Dimensionado de SAI:** $\text{VA} = \frac{\text{Vatios Totales} \times 1,25}{\text{Factor de Potencia (FP)}}$
- **Capacidad útil RAID:**
    - **RAID 1:** $1 \times S$ *(tolera $N - 1$ discos)*
    - **RAID 5:** $(N - 1) \times S$ *(mín. 3 discos, tolera 1 fallo)*
    - **RAID 6:** $(N - 2) \times S$ *(mín. 4 discos, tolera 2 fallos)*
    - **RAID 10:** $\frac{N \times S}{2}$ *(mín. 4 discos pares, tolera 1 fallo por espejo)*
- **Plazo máximo de notificación de brechas a la AEPD:** **72 horas**.
