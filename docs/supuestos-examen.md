---
tags:
  - Examen
  - Redes
  - Oracle
  - Linux
  - Seguridad (SAD)
  - Web (IAW)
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

---

## Supuesto 4: Dimensionado de SAI + RAID + Cortafuegos UFW + Brecha AEPD (SAD)

### Enunciado
Una oficina tiene un rack con **2 servidores de 350 W**, **1 NAS de 100 W** y **2 switches de 25 W** (Factor de Potencia $\text{FP} = 0,85$).
1. Calcula los **VA mínimos** del SAI aplicando un margen de seguridad del 25%.
2. Si el NAS monta **4 discos de 6 TB**, calcula la capacidad útil y la tolerancia a fallos en **RAID 5** frente a **RAID 6**.
3. Configura **UFW** denegando todo el tráfico entrante por defecto y permitiendo SSH (`22/tcp`) solo desde `192.168.20.0/24` y HTTPS (`443/tcp`) desde cualquier origen.
4. Si el NAS sufre un robo sin cifrado con datos de clientes, ¿en qué plazo máximo debe notificarse a la **AEPD**?

??? success "Solución paso a paso (Supuesto 4)"
    #### 1. Dimensionado del SAI
    - Potencia total: $(2 \times 350) + 100 + (2 \times 25) = 700 + 100 + 50 = \mathbf{850\text{ W}}$
    - Con margen del 25%: $850 \times 1,25 = \mathbf{1.062,5\text{ W}}$
    - Potencia aparente en VA: $\text{VA} = \frac{1062,5}{0,85} = \mathbf{1.250\text{ VA}}$ (comercialmente elegiríamos un SAI Online de **1.500 VA**).

    #### 2. Capacidad útil y tolerancia en RAID (4 discos de 6 TB)
    - **RAID 5:** $(N - 1) \times S = (4 - 1) \times 6\text{ TB} = \mathbf{18\text{ TB}}$ útiles. Tolera el fallo de **1 disco**.
    - **RAID 6:** $(N - 2) \times S = (4 - 2) \times 6\text{ TB} = \mathbf{12\text{ TB}}$ útiles. Tolera el fallo simultáneo de **2 discos**.

    #### 3. Reglas en UFW

    ```bash
    sudo ufw default deny incoming
    sudo ufw default allow outgoing
    sudo ufw allow from 192.168.20.0/24 to any port 22 proto tcp
    sudo ufw allow 443/tcp
    sudo ufw enable
    ```

    #### 4. Notificación a la AEPD
    - Al tratarse de una brecha de seguridad sobre datos personales sin cifrar que entraña riesgo para los derechos de los afectados, debe notificarse a la AEPD en un **plazo máximo de 72 horas** desde que se tiene constancia (Art. 33 RGPD), y comunicarse a los afectados si supone un alto riesgo (Art. 34 RGPD).

---

## Supuesto 5: Formulario Seguro con PHP `PDO` y MariaDB en Docker (IAW)

### Enunciado
Crea el script `guardar_contacto.php` que reciba por `POST` los campos `nombre` y `email`, valide ambos valores, los inserte de forma segura usando **consultas preparadas (`PDO`)** contra un contenedor MariaDB llamado `db` (base de datos `web_db`), y muestre una confirmación escapando la salida HTML contra XSS.

??? success "Solución paso a paso (Supuesto 5)"
    ```php
    <?php
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        http_response_code(405);
        exit('Método no permitido');
    }

    $nombre = trim($_POST['nombre'] ?? '');
    $email  = filter_var(trim($_POST['email'] ?? ''), FILTER_SANITIZE_EMAIL);

    if ($nombre === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        http_response_code(400);
        exit('Datos inválidos');
    }

    $dsn = 'mysql:host=db;dbname=web_db;charset=utf8mb4';
    $pdo = new PDO($dsn, 'wp_user', 'wp_secure_password', [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    ]);

    $stmt = $pdo->prepare('INSERT INTO contactos (nombre, email) VALUES (:nombre, :email)');
    $stmt->execute([
        ':nombre' => $nombre,
        ':email'  => $email,
    ]);

    echo 'Contacto guardado para: ' . htmlspecialchars($nombre, ENT_QUOTES, 'UTF-8');
    ```

---

## Supuesto 6: Bind9 + VirtualHost HTTPS con redirección en Apache2 (SRI)

### Enunciado
En la red `192.168.10.0/24`, el servidor `192.168.10.20` aloja el servicio DNS (Bind9) y la web corporativa `portal.empresa.lan`.
1. Escribe los registros mínimos necesarios en la zona directa `db.empresa.lan` y en la zona inversa `db.10.168.192` para `portal.empresa.lan` (`192.168.10.20`).
2. Configura un VirtualHost en Apache2 que escuche en el puerto `80` para `portal.empresa.lan` y redirija todo el tráfico de forma permanente (`301`) a `https://portal.empresa.lan/`.
3. Indica los comandos para validar tanto Bind9 como Apache2 antes de recargar los servicios.

??? success "Solución paso a paso (Supuesto 6)"
    #### 1. Registros en Bind9
    En `/etc/bind/db.empresa.lan`:

    ```bind
    @       IN  NS      ns1.empresa.lan.
    ns1     IN  A       192.168.10.20
    portal  IN  A       192.168.10.20
    www     IN  CNAME   portal.empresa.lan.
    ```

    En `/etc/bind/db.10.168.192`:

    ```bind
    @   IN  NS   ns1.empresa.lan.
    20  IN  PTR  portal.empresa.lan.
    ```

    #### 2. VirtualHost HTTP con redirección permanente a HTTPS

    ```apache
    <VirtualHost *:80>
        ServerName portal.empresa.lan
        Redirect permanent / https://portal.empresa.lan/
    </VirtualHost>
    ```

    #### 3. Validación y recarga segura

    ```bash
    sudo named-checkconf
    sudo named-checkzone empresa.lan /etc/bind/db.empresa.lan
    sudo named-checkzone 10.168.192.in-addr.arpa /etc/bind/db.10.168.192
    sudo apache2ctl configtest
    sudo systemctl reload bind9 apache2
    ```

---

## Supuesto 7: Consultas Agregadas y Bloque PL/SQL con Excepciones en Oracle (ASGBD)

### Enunciado
Dadas las tablas `DEPARTAMENTOS(dept_no, dnombre)` y `EMPLEADOS(emp_no, nombre, salario, dept_no)`:
1. Muestra el nombre de cada departamento y su salario medio, **únicamente** para los departamentos con **más de 3 empleados** y salario medio superior a `1800 €`, ordenados de mayor a menor media.
2. Escribe un bloque anónimo **PL/SQL** que busque el salario del empleado `emp_no = 7788`, lo imprima por pantalla y controle las excepciones `NO_DATA_FOUND` y `OTHERS`.

??? success "Solución paso a paso (Supuesto 7)"
    #### 1. Consulta SQL con `JOIN`, `GROUP BY` y `HAVING`

    ```sql
    SELECT d.dnombre,
           ROUND(AVG(e.salario), 2) AS salario_medio
    FROM departamentos d
    JOIN empleados e ON d.dept_no = e.dept_no
    GROUP BY d.dept_no, d.dnombre
    HAVING COUNT(e.emp_no) > 3
       AND AVG(e.salario) > 1800
    ORDER BY salario_medio DESC;
    ```

    #### 2. Bloque PL/SQL con control de excepciones

    ```sql
    SET SERVEROUTPUT ON;
    DECLARE
        v_nombre  empleados.nombre%TYPE;
        v_salario empleados.salario%TYPE;
    BEGIN
        SELECT nombre, salario
        INTO v_nombre, v_salario
        FROM empleados
        WHERE emp_no = 7788;

        DBMS_OUTPUT.PUT_LINE('Empleado: ' || v_nombre || ' - Salario: ' || v_salario);
    EXCEPTION
        WHEN NO_DATA_FOUND THEN
            DBMS_OUTPUT.PUT_LINE('Error: No existe el empleado 7788.');
        WHEN OTHERS THEN
            DBMS_OUTPUT.PUT_LINE('Error inesperado: ' || SQLERRM);
    END;
    /
    ```

---

## Supuesto 8: Stack Docker Compose Persistente + Verificación (IAW / DevOps)

### Enunciado
Diseña un fichero `compose.yaml` con dos servicios conectados en una red interna `app_net`:
- `db`: imagen `mariadb:11`, con base de datos `tienda`, usuario `appuser`, contraseña mediante variable de entorno y volumen persistente `db_data` montado en `/var/lib/mysql`.
- `web`: imagen `nginx:alpine`, exponiendo el puerto `8080:80` y dependiendo de `db`.
Indica además los comandos para levantarlo en segundo plano y comprobar que los datos sobreviven a un reinicio.

??? success "Solución paso a paso (Supuesto 8)"
    #### 1. Archivo `compose.yaml`

    ```yaml
    services:
      db:
        image: mariadb:11
        restart: unless-stopped
        environment:
          MARIADB_DATABASE: tienda
          MARIADB_USER: appuser
          MARIADB_PASSWORD: AppPassword#2026
          MARIADB_ROOT_PASSWORD: RootPassword#2026
        volumes:
          - db_data:/var/lib/mysql
        networks:
          - app_net

      web:
        image: nginx:alpine
        restart: unless-stopped
        ports:
          - "8080:80"
        depends_on:
          - db
        networks:
          - app_net

    volumes:
      db_data:

    networks:
      app_net:
    ```

    #### 2. Despliegue y comprobación de persistencia

    ```bash
    docker compose up -d
    docker compose ps
    docker compose down        # Elimina contenedores y red, CONSERVA el volumen db_data
    docker compose up -d       # Al levantar de nuevo, la BD sigue intacta
    ```
