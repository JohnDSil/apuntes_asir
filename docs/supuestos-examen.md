---
tags:
  - Examen
  - Redes
  - Oracle
  - Linux
---

# 🧪 Supuestos Prácticos Tipo Examen

Tres supuestos integrados resueltos de principio a fin, con el formato habitual de los exámenes prácticos de 2º ASIR.

---

## Supuesto 1: Diseño VLSM + DNS (Bind9) + Web HTTPS (SRI / PAR)

### Enunciado
Partiendo de la red `172.16.0.0/24`, diseña el direccionamiento con **VLSM** para:
- **Subred A (LAN Oficina):** 100 hosts.
- **Subred B (DMZ Web):** 28 hosts.
- **Subred C (Enlace Firewall–Router):** 2 hosts.

Además, configura la zona directa `empresa.lan` en Bind9 resolviendo `www.empresa.lan` hacia el servidor web de la DMZ (primera IP útil) y un VirtualHost en **Nginx** que redirija HTTP a HTTPS (`301`).

??? success "Solución paso a paso (Supuesto 1)"
    #### 1. Reparto VLSM (ordenado de mayor a menor)

    | Subred | Hosts pedidos | Prefijo | Máscara | Red | Rango útil | Broadcast |
    | :--- | :---: | :---: | :--- | :--- | :--- | :--- |
    | **LAN Oficina** | 100 | `/25` ($2^7-2=126$) | `255.255.255.128` | `172.16.0.0/25` | `.1 – .126` | `.127` |
    | **DMZ Web** | 28 | `/27` ($2^5-2=30$) | `255.255.255.224` | `172.16.0.128/27` | `.129 – .158` | `.159` |
    | **Enlace FW–RTR** | 2 | `/30` ($2^2-2=2$) | `255.255.255.252` | `172.16.0.160/30` | `.161 – .162` | `.163` |

    #### 2. Zona directa `/etc/bind/db.empresa.lan` (primera IP útil de DMZ = `172.16.0.129`)

    ```text
    $TTL 86400
    @   IN  SOA ns1.empresa.lan. admin.empresa.lan. (
            2026120401 3600 900 604800 86400 )

    @       IN  NS      ns1.empresa.lan.
    ns1     IN  A       172.16.0.10
    web     IN  A       172.16.0.129
    www     IN  CNAME   web.empresa.lan.
    ```

    Validación: `sudo named-checkzone empresa.lan /etc/bind/db.empresa.lan`

    #### 3. Server Block HTTPS en Nginx (`/etc/nginx/sites-available/empresa`)

    ```nginx
    server {
        listen 80;
        server_name www.empresa.lan;
        return 301 https://$host$request_uri;
    }

    server {
        listen 443 ssl;
        server_name www.empresa.lan;
        root /var/www/empresa;
        index index.html index.php;

        ssl_certificate     /etc/ssl/certs/empresa.crt;
        ssl_certificate_key /etc/ssl/private/empresa.key;
    }
    ```

    Validación: `sudo nginx -t && sudo systemctl reload nginx`

---

## Supuesto 2: SQL Avanzado y PL/SQL sobre `EMP` / `DEPT` (ASGBD)

### Enunciado
Sobre el esquema clásico de Oracle (`EMP` y `DEPT`):
1. Lista el nombre de cada departamento (`dname`) y el número de empleados que tiene, **incluyendo departamentos sin empleados** (`0`).
2. Muestra los empleados que ganan más que el salario medio de **su propio departamento** (subconsulta correlacionada).
3. Crea un procedimiento PL/SQL `subir_salario_dept` que reciba un `deptno` y un porcentaje, actualice los salarios de ese departamento y lance `RAISE_APPLICATION_ERROR(-20010, ...)` si el porcentaje es $\le 0$ o si el departamento no tiene empleados.

??? success "Solución paso a paso (Supuesto 2)"
    #### 1. Conteo con `LEFT JOIN` (evitando la trampa de `COUNT(*)`)

    ```sql
    SELECT d.deptno, d.dname, COUNT(e.empno) AS total_empleados
    FROM dept d
    LEFT JOIN emp e ON d.deptno = e.deptno
    GROUP BY d.deptno, d.dname
    ORDER BY d.deptno;
    ```

    #### 2. Subconsulta correlacionada

    ```sql
    SELECT e1.ename, e1.deptno, e1.sal
    FROM emp e1
    WHERE e1.sal > (
        SELECT AVG(e2.sal)
        FROM emp e2
        WHERE e2.deptno = e1.deptno
    );
    ```

    #### 3. Procedimiento PL/SQL con validación y `SQL%ROWCOUNT`

    ```sql
    CREATE OR REPLACE PROCEDURE subir_salario_dept (
        p_deptno IN emp.deptno%TYPE,
        p_porc   IN NUMBER
    ) IS
    BEGIN
        IF p_porc <= 0 THEN
            RAISE_APPLICATION_ERROR(-20010, 'El porcentaje debe ser mayor que 0.');
        END IF;

        UPDATE emp
        SET sal = sal * (1 + p_porc / 100)
        WHERE deptno = p_deptno;

        IF SQL%ROWCOUNT = 0 THEN
            RAISE_APPLICATION_ERROR(-20011, 'No existen empleados en el departamento ' || p_deptno);
        END IF;

        DBMS_OUTPUT.PUT_LINE('Salarios actualizados: ' || SQL%ROWCOUNT || ' filas.');
    END subir_salario_dept;
    /
    ```

---

## Supuesto 3: Script de Backup en Bash + `systemd timer` (ASO)

### Enunciado
Crea un script `/usr/local/bin/backup-web.sh` que comprima `/var/www/html` en `/var/backups/web-YYYY-MM-DD.tar.gz`, registre el resultado en `/var/log/backup-web.log` y borre copias con más de 7 días de antigüedad. Programa su ejecución diaria a las **02:30** mediante un servicio y timer de **systemd** con `Persistent=true`.

??? success "Solución paso a paso (Supuesto 3)"
    #### 1. Script `/usr/local/bin/backup-web.sh` (`chmod +x`)

    ```bash
    #!/bin/bash
    set -u

    ORIGEN="/var/www/html"
    DEST_DIR="/var/backups"
    LOG="/var/log/backup-web.log"
    ARCHIVO="$DEST_DIR/web-$(date +%F).tar.gz"

    mkdir -p "$DEST_DIR"

    if tar -czf "$ARCHIVO" -C "$ORIGEN" . 2>>"$LOG"; then
        echo "[$(date '+%F %T')] OK: Backup creado en $ARCHIVO" >> "$LOG"
        find "$DEST_DIR" -name "web-*.tar.gz" -type f -mtime +7 -delete
    else
        echo "[$(date '+%F %T')] ERROR: Falló el backup de $ORIGEN" >> "$LOG"
        exit 1
    fi
    ```

    #### 2. Unidad `/etc/systemd/system/backup-web.service`

    ```ini
    [Unit]
    Description=Copia de seguridad diaria de /var/www/html

    [Service]
    Type=oneshot
    ExecStart=/usr/local/bin/backup-web.sh
    ```

    #### 3. Temporizador `/etc/systemd/system/backup-web.timer`

    ```ini
    [Unit]
    Description=Ejecutar backup-web todos los días a las 02:30

    [Timer]
    OnCalendar=*-*-* 02:30:00
    Persistent=true

    [Install]
    WantedBy=timers.target
    ```

    Activación y verificación:

    ```bash
    sudo systemctl daemon-reload
    sudo systemctl enable --now backup-web.timer
    systemctl list-timers --all | grep backup-web
    ```
