---
tags:
  - Examen
  - Linux
  - Redes
  - SQL
  - Seguridad (SAD)
  - Docker
---

# 🩺 Troubleshooting ASIR: Errores Frecuentes y Solución

Guía de diagnóstico rápido organizada por módulo para resolver los fallos más habituales en prácticas y exámenes.

---

## 🗄️ Bases de Datos (Oracle y SQL)

| Error / Síntoma | Causa real | Solución exacta |
|---|---|---|
| `ORA-01950: no privileges on tablespace 'USERS'` | Usuario creado con `GRANT CONNECT, RESOURCE` pero sin cuota de espacio asignada | `ALTER USER alumno QUOTA UNLIMITED ON USERS;` |
| `ORA-00934: group function is not allowed here` | Se usó `COUNT()`, `SUM()` o `AVG()` dentro de la cláusula `WHERE` | Mover la condición de grupo a `HAVING` (después de `GROUP BY`). |
| `ORA-00937: not a single-group group function` | Hay una columna normal en el `SELECT` junto a una función agregada sin estar en `GROUP BY` | Añadir esa columna al `GROUP BY`. |
| `ORA-01427: single-row subquery returns more than one row` | Subconsulta escalar con `=`, `>` o `<` que devuelve varias filas | Cambiar a `IN`, `ANY`/`ALL` o filtrar la subconsulta para que devuelva 1 fila. |
| `NOT IN (...)` devuelve `0 filas` | La subconsulta devuelve al menos un `NULL` y `x != NULL` evalúa a `UNKNOWN` | Añadir `WHERE col IS NOT NULL` en la subconsulta o usar `NOT EXISTS`. |
| `DBMS_OUTPUT.PUT_LINE` no muestra nada | El buffer de salida está desactivado en SQL*Plus / SQLcl | Ejecutar `SET SERVEROUTPUT ON;` antes del bloque `BEGIN ... END;`. |

---

## 🌐 Servicios de Red (Bind9, Apache2, Nginx, SSH)

| Error / Síntoma | Causa real | Solución exacta |
|---|---|---|
| `NXDOMAIN` al consultar con `dig` en Bind9 | Falta el punto final (`.`) en un FQDN dentro del fichero de zona o error en `named.conf.local` | Revisar puntos finales (`ns1.empresa.lan.`) y validar con `named-checkzone` y `named-checkconf`. |
| `SERVFAIL` en Bind9 | Permisos incorrectos en ficheros de zona o error en reenviadores (`forwarders`) / DNSSEC | Comprobar `journalctl -u named -n 30` y permisos `chown bind:bind`. |
| `ERR_TOO_MANY_REDIRECTS` en web | Bucle de redirección HTTP↔HTTPS detrás de un proxy inverso (NPM/Nginx) | Configurar el VirtualHost backend en HTTP (80) si el proxy ya termina el TLS (443), o pasar `X-Forwarded-Proto`. |
| `403 Forbidden` en Apache2/Nginx | Permisos insuficientes en `DocumentRoot`, falta `index.html/php` o directiva `Require all granted` | Revisar `chmod 755` en carpetas, `644` en ficheros y propietario `www-data`. |
| `Permission denied (publickey)` en SSH | Permisos demasiado abiertos en `~/.ssh` o `authorized_keys`, o `PubkeyAuthentication no` | En el servidor: `chmod 700 ~/.ssh && chmod 600 ~/.ssh/authorized_keys` y revisar `sshd -t`. |

---

## 🐧 Linux, Automatización, Samba y NFS

| Error / Síntoma | Causa real | Solución exacta |
|---|---|---|
| Script en `/etc/cron.daily/backup.sh` nunca se ejecuta | `run-parts` ignora silenciosamente ficheros con extensión (`.sh`, `.py`) | Renombrar quitando `.sh` (`mv backup.sh backup`) y asegurar `chmod +x`. |
| Bucle `while IFS=":" read -r USER UID` falla en Bash | `UID` es una variable `readonly` reservada de Bash | Renombrar la variable a `USER_ID` o `COL_UID`. |
| Archivo nuevo en carpeta compartida no hereda el grupo | Falta el bit especial **SGID** en el directorio | `chmod 2770 /srv/compartido && chgrp sistemas /srv/compartido`. |
| Usuario Windows no entra en Samba aunque existe en Linux | Samba mantiene su propia base de contraseñas | Dar de alta al usuario en Samba con `sudo smbpasswd -a usuario` y validar con `testparm`. |
| `root` del cliente NFS recibe `Permission denied` al escribir | Opción `root_squash` activa por defecto en `/etc/exports` | Mantenerlo por seguridad y usar un usuario normal con permisos adecuados, o evaluar `no_root_squash` solo en laboratorio aislado. |

---

## 🐳 Docker y PHP

| Error / Síntoma | Causa real | Solución exacta |
|---|---|---|
| Contenedor se queda en estado `Exited (1)` | El proceso principal del contenedor falló o terminó inmediatamente | Ver logs con `docker compose logs <servicio>` o `docker logs <id>`. |
| `Bind for 0.0.0.0:80 failed: port is already allocated` | Ya hay otro servicio (ej. Apache2/Nginx del host) ocupando el puerto 80 | Parar el servicio local (`sudo systemctl stop apache2`) o mapear otro puerto (`8080:80`). |
| PHP con PDO no conecta a `localhost` dentro de Docker | Dentro de un contenedor `localhost` es el propio contenedor PHP, no el contenedor `db` | Usar como `host` el nombre del servicio en `compose.yaml` (ej. `mysql:host=db;dbname=web_db`). |
