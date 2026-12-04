(function () {
  const QUESTIONS = [
    {
      cat: "Redes",
      q: "¿Cuántas direcciones de host útiles ofrece una subred con máscara /27?",
      opts: ["14", "30", "32", "62"],
      ans: 1,
      exp: "Con /27 quedan 5 bits de host (32 - 27 = 5). 2^5 - 2 = 30 direcciones útiles."
    },
    {
      cat: "Redes",
      q: "¿Qué registro DNS de una zona inversa traduce una IPv4 a nombre de dominio?",
      opts: ["A", "CNAME", "PTR", "MX"],
      ans: 2,
      exp: "El registro PTR (Pointer) resuelve direcciones IP hacia nombres de dominio en zonas in-addr.arpa."
    },
    {
      cat: "Redes",
      q: "¿Qué protocolo y puerto utiliza por defecto OpenVPN en el diseño estándar de laboratorio?",
      opts: ["TCP 22", "UDP 1194", "TCP 445", "UDP 53"],
      ans: 1,
      exp: "OpenVPN utiliza por defecto el puerto 1194/UDP para el túnel cifrado."
    },
    {
      cat: "Redes",
      q: "¿Qué estándar etiqueta las tramas de varias VLANs sobre un enlace trunk?",
      opts: ["IEEE 802.3af", "IEEE 802.1Q", "IEEE 802.11ax", "RFC 1918"],
      ans: 1,
      exp: "IEEE 802.1Q inserta una etiqueta de 4 bytes en la trama Ethernet para identificar la VLAN."
    },
    {
      cat: "Linux",
      q: "Un directorio compartido tiene permisos 2770. ¿Qué indica el dígito 2 inicial?",
      opts: ["Sticky Bit", "SUID", "SGID (herencia de grupo)", "Solo lectura"],
      ans: 2,
      exp: "El 2 en permisos especiales corresponde a SGID; en un directorio hace que los archivos nuevos hereden su grupo."
    },
    {
      cat: "Linux",
      q: "¿Por qué un script llamado /etc/cron.daily/backup.sh no se ejecuta en Debian/Ubuntu?",
      opts: [
        "Porque cron.daily solo admite scripts en Python",
        "Porque run-parts ignora archivos con punto en el nombre",
        "Porque /etc/cron.daily requiere extensión .cron",
        "Porque solo root puede usar archivos .sh"
      ],
      ans: 1,
      exp: "run-parts ignora silenciosamente los ficheros con extensión (.sh, .py). Debe llamarse 'backup' y tener +x."
    },
    {
      cat: "Linux",
      q: "¿Qué comando verifica la sintaxis de /etc/samba/smb.conf antes de recargar el servicio?",
      opts: ["smbcheck", "testparm", "samba-tool test", "named-checkconf"],
      ans: 1,
      exp: "testparm analiza /etc/samba/smb.conf e informa de errores de sintaxis y parámetros efectivos."
    },
    {
      cat: "Linux",
      q: "¿Qué directiva en un archivo .timer de systemd recupera ejecuciones perdidas si el equipo estuvo apagado?",
      opts: ["Restart=always", "Persistent=true", "WantedBy=multi-user.target", "OnBootSec=0"],
      ans: 1,
      exp: "Persistent=true hace que systemd lance el servicio al arrancar si se perdió la última ventana programada."
    },
    {
      cat: "Linux",
      q: "¿Por qué en Bash falla 'while IFS=\":\" read -r USER UID GID'?",
      opts: [
        "Porque IFS no puede ser ':'",
        "Porque UID es una variable readonly reservada de Bash",
        "Porque read solo admite 2 variables",
        "Porque falta sudo delante de read"
      ],
      ans: 1,
      exp: "UID es una variable de solo lectura en Bash; debe usarse otro nombre como USER_ID."
    },
    {
      cat: "Bases de Datos",
      q: "En Oracle, ¿qué error indica que una subconsulta escalar con '=' ha devuelto más de una fila?",
      opts: ["ORA-00937", "ORA-01403", "ORA-01427", "ORA-01950"],
      ans: 2,
      exp: "ORA-01427: single-row subquery returns more than one row."
    },
    {
      cat: "Bases de Datos",
      q: "Si una subconsulta usada con NOT IN devuelve un valor NULL, ¿qué ocurre con la consulta principal?",
      opts: [
        "Ignora el NULL automáticamente",
        "Puede devolver 0 filas porque la comparación resulta en UNKNOWN",
        "Lanza un error de sintaxis ORA-00934",
        "Convierte el NULL en 0"
      ],
      ans: 1,
      exp: "Cualquier comparación con NULL evalúa a UNKNOWN. Con NOT IN conviene filtrar IS NOT NULL o usar NOT EXISTS."
    },
    {
      cat: "Bases de Datos",
      q: "Tras crear un usuario en Oracle con GRANT connect, resource, recibe ORA-01950 al crear tablas. ¿Qué falta?",
      opts: [
        "GRANT SYSDBA",
        "ALTER USER ... QUOTA UNLIMITED ON USERS",
        "SET SERVEROUTPUT ON",
        "COMMIT"
      ],
      ans: 1,
      exp: "El rol RESOURCE no otorga cuota automática en el tablespace USERS; hay que asignarla con ALTER USER ... QUOTA."
    },
    {
      cat: "Bases de Datos",
      q: "¿Qué diferencia hay entre DELETE y TRUNCATE respecto a las transacciones?",
      opts: [
        "TRUNCATE es DML y admite ROLLBACK siempre",
        "DELETE es DML (permite ROLLBACK); TRUNCATE es DDL (COMMIT implícito)",
        "Ambos son idénticos internamente",
        "DELETE borra la estructura de la tabla"
      ],
      ans: 1,
      exp: "DELETE registra fila a fila y permite ROLLBACK; TRUNCATE desasigna páginas de golpe como DDL."
    },
    {
      cat: "Seguridad",
      q: "Disponemos de 4 discos de 4 TB en RAID 6. ¿Cuál es la capacidad útil y la tolerancia a fallos?",
      opts: [
        "12 TB útiles y tolera 1 disco",
        "8 TB útiles y tolera hasta 2 discos",
        "16 TB útiles y tolera 0 discos",
        "8 TB útiles y tolera 1 disco"
      ],
      ans: 1,
      exp: "En RAID 6 la capacidad útil es (N - 2) * S = (4 - 2) * 4 TB = 8 TB, y tolera el fallo simultáneo de hasta 2 discos."
    },
    {
      cat: "Seguridad",
      q: "¿Cuál es el plazo máximo para notificar una brecha de datos personales a la AEPD (Art. 33 RGPD)?",
      opts: ["24 horas", "48 horas", "72 horas", "1 mes"],
      ans: 2,
      exp: "El Responsable del Tratamiento debe notificar la brecha a la AEPD en un máximo de 72 horas desde que tiene constancia."
    },
    {
      cat: "Seguridad",
      q: "¿Qué diferencia a un IDS de un IPS en seguridad perimetral?",
      opts: [
        "El IDS cifra el tráfico y el IPS no",
        "El IDS solo detecta y alerta; el IPS detecta y bloquea activamente",
        "El IPS solo funciona en capa 2",
        "No existe diferencia técnica entre ambos"
      ],
      ans: 1,
      exp: "Un IDS es pasivo (monitoriza y genera alertas), mientras que un IPS actúa en línea bloqueando conexiones maliciosas."
    },
    {
      cat: "Seguridad",
      q: "¿Qué tipo de SAI garantiza 0 ms de tiempo de transferencia en caso de corte eléctrico?",
      opts: ["SAI Offline / Standby", "SAI Line-Interactive", "SAI Online de doble conversión", "Regleta con fusible"],
      ans: 2,
      exp: "El SAI Online de doble conversión (VFI) alimenta continuamente la carga desde el inversor (0 ms de conmutación)."
    },
    {
      cat: "Seguridad",
      q: "¿Qué registro DNS firma criptográficamente los correos salientes para demostrar integridad y origen?",
      opts: ["PTR", "DKIM", "CNAME", "SRV"],
      ans: 1,
      exp: "DKIM firma el correo con clave privada y publica la clave pública en un registro TXT del DNS."
    },
    {
      cat: "Web y DevOps",
      q: "¿Qué código HTTP se recomienda devolver tras procesar un POST para evitar reenvíos duplicados al pulsar F5 (patrón PRG)?",
      opts: ["200 OK", "302 Found (redirección a GET)", "405 Method Not Allowed", "502 Bad Gateway"],
      ans: 1,
      exp: "El patrón Post/Redirect/Get responde al POST con una redirección 302 hacia una página de confirmación por GET."
    },
    {
      cat: "Web y DevOps",
      q: "En Git, ¿qué comando descarga los cambios remotos al repositorio local (.git) sin modificar tu directorio de trabajo?",
      opts: ["git pull", "git fetch", "git merge", "git checkout"],
      ans: 1,
      exp: "git fetch actualiza las referencias remotas en .git sin tocar tus archivos ni hacer merge; git pull sí fusiona en el directorio de trabajo."
    },
    {
      cat: "Web y DevOps",
      q: "En un formulario HTML, ¿qué atributo de <input> es obligatorio para que el navegador envíe el campo al servidor PHP?",
      opts: ["id", "class", "name", "placeholder"],
      ans: 2,
      exp: "El atributo id sirve para CSS/JS/<label>, pero el servidor solo recibe los campos que tienen atributo name."
    },
    {
      cat: "Web y DevOps",
      q: "En Docker Compose, ¿qué diferencia hay entre 'docker compose down' y 'docker compose down -v'?",
      opts: [
        "No hay ninguna diferencia",
        "down conserva los volúmenes de datos; down -v los elimina",
        "down -v solo reinicia la red",
        "down borra las imágenes descargadas"
      ],
      ans: 1,
      exp: "Añadir -v elimina los volúmenes nombrados declarados en el compose, borrando los datos persistentes."
    },
    {
      cat: "Web y DevOps",
      q: "¿Qué función de PHP debes usar al imprimir datos de usuario en HTML para prevenir ataques XSS?",
      opts: ["trim()", "stripslashes()", "htmlspecialchars()", "var_dump()"],
      ans: 2,
      exp: "htmlspecialchars($texto, ENT_QUOTES, 'UTF-8') convierte <, >, ', \" y & en entidades HTML seguras."
    },
    {
      cat: "Web y DevOps",
      q: "¿Qué herramienta de monitorización recolecta métricas mediante scraping (pull) y las consulta con PromQL?",
      opts: ["Nagios", "Prometheus", "Grafana", "Zenity"],
      ans: 1,
      exp: "Prometheus almacena series temporales mediante scraping periódico y usa PromQL; Grafana es la capa visual."
    },
    // --- Ampliación Redes (8 nuevas -> 12 total) ---
    {
      cat: "Redes",
      q: "¿Cuál es la dirección de broadcast de la subred 192.168.10.64/26?",
      opts: ["192.168.10.95", "192.168.10.127", "192.168.10.128", "192.168.10.255"],
      ans: 1,
      exp: "Una máscara /26 tiene salto de 64 en el último octeto: red .64, rango útil .65-.126 y broadcast .127."
    },
    {
      cat: "Redes",
      q: "En el ciclo DHCP (DORA), ¿qué mensaje envía el cliente para aceptar formalmente la IP ofrecida?",
      opts: ["DHCPDISCOVER", "DHCPOFFER", "DHCPREQUEST", "DHCPACK"],
      ans: 2,
      exp: "El orden del ciclo DORA es: Discover (cliente), Offer (servidor), Request (cliente) y Ack (servidor)."
    },
    {
      cat: "Redes",
      q: "¿Qué comando comprueba únicamente la sintaxis de un fichero de zona directa o inversa en Bind9?",
      opts: ["named-checkconf", "named-checkzone", "dig +trace", "rndc reload"],
      ans: 1,
      exp: "named-checkconf valida named.conf y sus opciones; named-checkzone valida los registros SOA, NS, A, PTR de una zona."
    },
    {
      cat: "Redes",
      q: "¿Qué rango pertenece a las direcciones privadas RFC 1918 de clase B?",
      opts: ["10.0.0.0/8", "172.16.0.0/12", "192.168.0.0/16", "169.254.0.0/16"],
      ans: 1,
      exp: "Las tres redes privadas RFC 1918 son 10.0.0.0/8, 172.16.0.0/12 (172.16.0.0 - 172.31.255.255) y 192.168.0.0/16."
    },
    {
      cat: "Redes",
      q: "¿Qué registro DNS indica qué servidores de correo reciben emails para un dominio y con qué prioridad?",
      opts: ["A", "TXT", "MX", "NS"],
      ans: 2,
      exp: "El registro MX (Mail Exchanger) define los servidores de correo entrante y su prioridad (menor número = mayor prioridad)."
    },
    {
      cat: "Redes",
      q: "En Apache2 sobre Debian, ¿qué comando habilita un VirtualHost definido en /etc/apache2/sites-available/web.conf?",
      opts: ["a2enmod web.conf", "a2ensite web.conf", "systemctl enable web.conf", "apache2ctl enable web.conf"],
      ans: 1,
      exp: "a2ensite crea el enlace simbólico en sites-enabled/; a2enmod habilita módulos."
    },
    {
      cat: "Redes",
      q: "¿Qué dirección IPv4 indica que un equipo Windows/Linux no obtuvo respuesta de un servidor DHCP (APIPA)?",
      opts: ["127.0.0.1", "169.254.x.x", "192.0.2.x", "0.0.0.0"],
      ans: 1,
      exp: "El bloque 169.254.0.0/16 corresponde a APIPA (Automatic Private IP Addressing) cuando falla DHCP."
    },
    {
      cat: "Redes",
      q: "¿En qué capa del modelo OSI opera un switch gestionable estándar (sin routing L3) utilizando tablas MAC?",
      opts: ["Capa 1 (Física)", "Capa 2 (Enlace de datos)", "Capa 3 (Red)", "Capa 4 (Transporte)"],
      ans: 1,
      exp: "Un switch clásico conmuta tramas Ethernet basándose en direcciones MAC en Capa 2 (Enlace)."
    },
    // --- Ampliación Linux (7 nuevas -> 12 total) ---
    {
      cat: "Linux",
      q: "¿Qué valor octal de chmod asigna permisos rwxr-x--- a un archivo o directorio?",
      opts: ["755", "750", "640", "770"],
      ans: 1,
      exp: "rwx = 4+2+1 = 7, r-x = 4+0+1 = 5, --- = 0 -> 750."
    },
    {
      cat: "Linux",
      q: "En Bash, ¿qué variable especial contiene el código de salida (exit status) del último comando ejecutado?",
      opts: ["$0", "$#", "$?", "$$"],
      ans: 2,
      exp: "$? devuelve 0 si el comando anterior terminó con éxito o un código distinto de 0 si falló."
    },
    {
      cat: "Linux",
      q: "¿Qué utilidad permite editar el archivo /etc/sudoers verificando la sintaxis antes de guardar?",
      opts: ["nano /etc/sudoers", "visudo", "usermod -aG sudo", "sudocheck"],
      ans: 1,
      exp: "visudo bloquea el archivo y comprueba errores de sintaxis antes de aplicarlo, evitando dejar el sistema sin sudo."
    },
    {
      cat: "Linux",
      q: "¿Qué expresión cron ejecuta un script todos los lunes a las 03:30 de la madrugada?",
      opts: ["30 3 * * 1", "3 30 * * 1", "30 3 1 * *", "* 30 3 * 1"],
      ans: 0,
      exp: "El formato cron es: minuto(30) hora(3) día_mes(*) mes(*) día_semana(1 = lunes)."
    },
    {
      cat: "Linux",
      q: "¿Qué servicio complementario de cron ejecuta tareas periódicas atrasadas cuando el equipo ha estado apagado?",
      opts: ["atd", "anacron", "rsyslog", "udev"],
      ans: 1,
      exp: "anacron comprueba marcas de tiempo y lanza tareas diarias/semanales/mensuales pendientes tras un apagado."
    },
    {
      cat: "Linux",
      q: "En NFS, ¿qué opción en /etc/exports evita que el root del cliente tenga privilegios de root en el recurso compartido?",
      opts: ["no_root_squash", "root_squash", "sync", "ro"],
      ans: 1,
      exp: "root_squash (activa por defecto) mapea el UID 0 del cliente al usuario anónimo nobody en el servidor."
    },
    {
      cat: "Linux",
      q: "¿Qué comando muestra en tiempo real las últimas líneas del log de un servicio systemd como ssh?",
      opts: ["dmesg -u ssh", "journalctl -u ssh -f", "systemctl status --tail ssh", "cat /var/log/systemd"],
      ans: 1,
      exp: "journalctl -u <unidad> -f sigue en directo los registros del servicio en systemd."
    },
    // --- Ampliación Bases de Datos (8 nuevas -> 12 total) ---
    {
      cat: "Bases de Datos",
      q: "En SQL, ¿qué cláusula permite filtrar grupos ya agregados por funciones como COUNT() o SUM()?",
      opts: ["WHERE", "ORDER BY", "HAVING", "DISTINCT"],
      ans: 2,
      exp: "WHERE filtra filas antes de agrupar; HAVING filtra grupos después de GROUP BY."
    },
    {
      cat: "Bases de Datos",
      q: "¿Qué propiedad ACID garantiza que una transacción se ejecute por completo o no se aplique nada en absoluto?",
      opts: ["Consistencia (Consistency)", "Atomicidad (Atomicity)", "Aislamiento (Isolation)", "Durabilidad (Durability)"],
      ans: 1,
      exp: "La Atomicidad ('todo o nada') asegura que si falla un paso se hace ROLLBACK completo."
    },
    {
      cat: "Bases de Datos",
      q: "En Oracle, ¿qué error aparece si seleccionamos una columna no agregada junto a COUNT(*) sin incluirla en GROUP BY?",
      opts: ["ORA-00937", "ORA-01403", "ORA-01722", "ORA-00001"],
      ans: 0,
      exp: "ORA-00937: not a single-group group function. Toda columna no agregada del SELECT debe ir en GROUP BY."
    },
    {
      cat: "Bases de Datos",
      q: "¿Qué tipo de JOIN devuelve todas las filas de la tabla izquierda y las coincidentes de la derecha (o NULL si no hay)?",
      opts: ["INNER JOIN", "LEFT OUTER JOIN", "CROSS JOIN", "NATURAL JOIN"],
      ans: 1,
      exp: "LEFT JOIN conserva todas las filas de la tabla izquierda aunque no tengan correspondencia en la derecha."
    },
    {
      cat: "Bases de Datos",
      q: "En PL/SQL, ¿qué instrucción se necesita en SQL*Plus para ver en pantalla la salida de DBMS_OUTPUT.PUT_LINE?",
      opts: ["SET ECHO ON", "SET SERVEROUTPUT ON", "ENABLE DBMS_OUTPUT", "COMMIT OUTPUT"],
      ans: 1,
      exp: "Por defecto SQL*Plus tiene desactivada la impresión del buffer de DBMS_OUTPUT hasta ejecutar SET SERVEROUTPUT ON."
    },
    {
      cat: "Bases de Datos",
      q: "En diseño relacional, ¿qué forma normal elimina las dependencias transitivas entre atributos no clave?",
      opts: ["1FN", "2FN", "3FN", "FNBC"],
      ans: 2,
      exp: "La Tercera Forma Normal (3FN) exige que ningún atributo no clave dependa transitivamente de la clave primaria."
    },
    {
      cat: "Bases de Datos",
      q: "¿Qué sentencia SQL en Oracle crea una vista lógica de solo lectura para restringir qué columnas ve un usuario?",
      opts: ["CREATE TABLE ... READ ONLY", "CREATE VIEW ... WITH READ ONLY", "CREATE INDEX ... READ ONLY", "GRANT SELECT ONLY"],
      ans: 1,
      exp: "WITH READ ONLY impide operaciones DML (INSERT/UPDATE/DELETE) a través de la vista."
    },
    {
      cat: "Bases de Datos",
      q: "En Oracle PL/SQL, ¿qué excepción predefinida salta cuando un SELECT ... INTO no encuentra ninguna fila?",
      opts: ["TOO_MANY_ROWS", "NO_DATA_FOUND", "ZERO_DIVIDE", "DUP_VAL_ON_INDEX"],
      ans: 1,
      exp: "NO_DATA_FOUND (ORA-01403) se lanza cuando SELECT INTO devuelve 0 filas; TOO_MANY_ROWS si devuelve más de 1."
    },
    // --- Ampliación Seguridad (7 nuevas -> 12 total) ---
    {
      cat: "Seguridad",
      q: "En la regla de backups 3-2-1, ¿qué significa el número 2?",
      opts: [
        "2 copias diarias",
        "Almacenar las copias en al menos 2 tipos de soporte distintos",
        "Usar 2 contraseñas diferentes",
        "Conservar backups durante 2 años"
      ],
      ans: 1,
      exp: "3-2-1: 3 copias totales, en 2 soportes/medios distintos (ej. NAS + disco externo/cinta), y 1 fuera de la sede (off-site)."
    },
    {
      cat: "Seguridad",
      q: "¿Qué tipo de copia de seguridad respalda únicamente los datos modificados desde la última copia completa (Full)?",
      opts: ["Incremental", "Diferencial", "Espejo (Mirror)", "Instantánea (Snapshot)"],
      ans: 1,
      exp: "La diferencial copia todo lo cambiado desde el último Full (restauración rápida: Full + última Diferencial); la incremental desde el último backup cualquiera."
    },
    {
      cat: "Seguridad",
      q: "¿Qué algoritmo asimétrico es el estándar actual recomendado en ssh-keygen frente a claves RSA antiguas?",
      opts: ["MD5", "DES", "Ed25519", "RC4"],
      ans: 2,
      exp: "Ed25519 ofrece alta seguridad con claves cortas y gran rendimiento frente a RSA-2048 o DSA (obsoleto)."
    },
    {
      cat: "Seguridad",
      q: "¿Para qué sirve un archivo de hash SHA-256 en informática forense al adquirir un disco?",
      opts: [
        "Para comprimir la imagen del disco",
        "Para demostrar integridad y que la evidencia no fue alterada (cadena de custodia)",
        "Para cifrar la partición",
        "Para recuperar sectores dañados"
      ],
      ans: 1,
      exp: "El hash criptográfico verifica bit a bit que la copia forense es idéntica al original durante todo el proceso."
    },
    {
      cat: "Seguridad",
      q: "¿Qué mecanismo de correo publica qué direcciones IP tienen permiso para enviar emails en nombre de un dominio?",
      opts: ["SPF", "PTR", "ARP", "SNMP"],
      ans: 0,
      exp: "SPF (Sender Policy Framework) se publica en un registro TXT DNS listando los servidores autorizados para enviar correo."
    },
    {
      cat: "Seguridad",
      q: "¿Cuál es la principal diferencia entre hashing (ej. SHA-256 / Argon2) y cifrado simétrico (ej. AES-256)?",
      opts: [
        "El hashing es irreversible; el cifrado permite recuperar el texto original con la clave",
        "El cifrado no usa clave",
        "El hashing sirve para enviar archivos grandes",
        "Son exactamente lo mismo"
      ],
      ans: 0,
      exp: "Una función hash es unidireccional (ideal para contraseñas e integridad), mientras que el cifrado es reversible."
    },
    {
      cat: "Seguridad",
      q: "Según el RGPD, ¿qué principio obliga a recopilar únicamente los datos estrictamente necesarios para la finalidad declarada?",
      opts: ["Portabilidad", "Minimización de datos", "Disponibilidad", "No repudio"],
      ans: 1,
      exp: "El principio de minimización (Art. 5.1.c RGPD) exige que los datos sean adecuados, pertinentes y limitados a lo necesario."
    },
    // --- Ampliación Web y DevOps (6 nuevas -> 12 total) ---
    {
      cat: "Web y DevOps",
      q: "En un contenedor Docker, ¿qué instrucción del Dockerfile ejecuta un comando durante la construcción de la imagen?",
      opts: ["CMD", "RUN", "ENTRYPOINT", "EXPOSE"],
      ans: 1,
      exp: "RUN ejecuta comandos al construir la imagen (docker build); CMD/ENTRYPOINT definen qué se ejecuta al iniciar el contenedor."
    },
    {
      cat: "Web y DevOps",
      q: "En Arquitectura Hardware (1º FH), ¿qué memoria es volátil, más rápida que la RAM principal y reside dentro de la CPU?",
      opts: ["EEPROM", "Caché (L1/L2/L3)", "NVMe", "Swap"],
      ans: 1,
      exp: "La memoria caché SRAM integrada en el procesador (L1/L2/L3) reduce la latencia frente a la DRAM principal."
    },
    {
      cat: "Web y DevOps",
      q: "En PHP con PDO, ¿por qué se utilizan consultas preparadas (prepare + execute) en lugar de concatenar variables en el SQL?",
      opts: [
        "Para que el código sea más corto",
        "Para prevenir ataques de Inyección SQL (SQLi)",
        "Para activar HTTPS automáticamente",
        "Para comprimir la respuesta JSON"
      ],
      ans: 1,
      exp: "Las consultas preparadas separan la estructura SQL de los datos del usuario, neutralizando la Inyección SQL."
    },
    {
      cat: "Web y DevOps",
      q: "En Git, ¿qué comando deshace el añadido al Staging Area (git add) de un fichero sin perder los cambios en tu disco?",
      opts: ["git reset --hard", "git restore --staged <fichero>", "git rm -f <fichero>", "git clean -fd"],
      ans: 1,
      exp: "git restore --staged saca el archivo del índice (staging) manteniendo intactas las modificaciones locales."
    },
    {
      cat: "Web y DevOps",
      q: "En Markdown / LMSGI, ¿qué etiqueta HTML5 semántica representa la barra de navegación principal de un sitio web?",
      opts: ["<div id='menu'>", "<nav>", "<aside>", "<section>"],
      ans: 1,
      exp: "<nav> identifica bloques principales de enlaces de navegación, mejorando accesibilidad y SEO."
    },
    {
      cat: "Web y DevOps",
      q: "En inglés técnico IT (ticketing), ¿qué significa 'escalate a ticket to Tier 2'?",
      opts: [
        "Cerrar la incidencia por duplicada",
        "Derivar la incidencia a un nivel técnico superior (Nivel 2)",
        "Reiniciar el servidor de correo",
        "Cambiar la prioridad a baja"
      ],
      ans: 1,
      exp: "Escalar un ticket significa pasarlo a un equipo especializado o de mayor nivel técnico cuando Tier 1 no puede resolverlo."
    }
  ];

  const FLASHCARDS = [
    { front: "Puerto DNS (consultas y transferencias)", back: "53/UDP (consultas) y 53/TCP (transferencias de zona)" },
    { front: "Puertos DHCP (Servidor / Cliente)", back: "67/UDP (Servidor) y 68/UDP (Cliente) — Ciclo DORA" },
    { front: "Validar sintaxis de Bind9", back: "named-checkconf y named-checkzone <zona> <fichero>" },
    { front: "Error ORA-01950 en Oracle", back: "Usuario sin cuota en tablespace USERS (ALTER USER ... QUOTA UNLIMITED ON USERS)" },
    { front: "Error ORA-00934 vs ORA-00937", back: "00934: función de grupo en WHERE (usar HAVING) | 00937: falta columna en GROUP BY" },
    { front: "Capacidad útil RAID 5 vs RAID 6", back: "RAID 5: (N - 1) × S (tolera 1 fallo) | RAID 6: (N - 2) × S (tolera 2 fallos)" },
    { front: "Regla 3-2-1 de Backups", back: "3 copias · 2 soportes físicos distintos · 1 copia externa cifrada" },
    { front: "Plazo máximo brecha AEPD (RGPD)", back: "72 horas desde que se tiene constancia (Art. 33 RGPD)" },
    { front: "Validar Samba / Apache / Nginx / SSH", back: "testparm · apache2ctl configtest · nginx -t · sshd -t" },
    { front: "Diferencia git fetch vs git pull", back: "git fetch descarga sin tocar tu carpeta; git pull descarga y fusiona en tu rama" },
    { front: "Puertos estándar HTTP / HTTPS / SSH / RDP", back: "HTTP: 80/TCP · HTTPS: 443/TCP · SSH: 22/TCP · RDP: 3389/TCP" },
    { front: "Puertos correo: SMTP / SMTPS / IMAPS", back: "SMTP: 25 o 587 (Submission) · SMTPS: 465 · IMAPS: 993/TCP" },
    { front: "Permisos especiales: SUID / SGID / Sticky", back: "SUID (4xxx): ejecuta como dueño · SGID (2xxx): hereda grupo · Sticky (1xxx): solo borra el dueño" },
    { front: "DELETE vs TRUNCATE en SQL", back: "DELETE es DML (permite ROLLBACK y WHERE); TRUNCATE es DDL (COMMIT implícito, vacía toda la tabla)" },
    { front: "Error ORA-01427 en subconsultas", back: "Subconsulta de una sola fila (=, >, <) devuelve varias filas. Usar IN, ANY/ALL o filtrar" },
    { front: "Diferencial vs Incremental (Backups)", back: "Diferencial: cambios desde último Full (Full + última Dif.) | Incremental: cambios desde el último backup" },
    { front: "Fórmula VA mínimos de un SAI", back: "VA = (Vatios totales × Margen seguridad) / Factor de Potencia (FP)" },
    { front: "Prevención SQLi y XSS en PHP", back: "SQLi: consultas preparadas PDO (prepare/execute) | XSS: htmlspecialchars($var, ENT_QUOTES, 'UTF-8')" },
    { front: "Patrón PRG en formularios web", back: "Post / Redirect / Get: responder al POST con HTTP 302 hacia una vista GET para evitar duplicados al pulsar F5" },
    { front: "SPF vs DKIM vs DMARC", back: "SPF: IPs autorizadas (TXT) · DKIM: firma criptográfica · DMARC: política qué hacer si fallan SPF/DKIM" },
    { front: "docker compose down vs down -v", back: "down elimina contenedores y redes manteniendo volúmenes; down -v borra también los volúmenes" },
    { front: "Persistent=true en systemd .timer", back: "Ejecuta al arrancar las tareas programadas que se perdieron mientras el equipo estuvo apagado" },
    { front: "Rangos IP privados RFC 1918", back: "10.0.0.0/8 · 172.16.0.0/12 (172.16–172.31) · 192.168.0.0/16" },
    { front: "Tipos de SAI (Offline / Line-Int / Online)", back: "Offline: básico con corte (4-10 ms) · Line-Int: regula tensión AVR · Online doble conversión: 0 ms" }
  ];

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function saveQuizStats(notaNum) {
    const KEY = "apuntes_asir_quiz_stats_v1";
    try {
      const raw = localStorage.getItem(KEY);
      const data = raw ? JSON.parse(raw) : {};
      const n = Number(notaNum);
      data.last = n.toFixed(1);
      data.best = data.best !== undefined ? Math.max(Number(data.best), n).toFixed(1) : n.toFixed(1);
      localStorage.setItem(KEY, JSON.stringify(data));
    } catch {
      // ignore storage errors
    }
  }

  function renderQuiz() {
    const root = document.getElementById("asir-quiz-root");
    if (!root) return;

    const cats = ["Todas", ...new Set(QUESTIONS.map((q) => q.cat))];
    let currentCat = "Todas";
    let currentList = QUESTIONS.slice();
    let timerId = null;
    let remainingSec = 0;

    function stopTimer() {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
    }

    function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function formatTime(sec) {
      const m = String(Math.floor(sec / 60)).padStart(2, "0");
      const s = String(sec % 60).padStart(2, "0");
      return `${m}:${s}`;
    }

    function setCategory(cat) {
      currentCat = cat;
      currentList = cat === "Todas" ? QUESTIONS.slice() : QUESTIONS.filter((q) => q.cat === cat);
    }

    function draw() {
      stopTimer();
      const list = currentList;
      root.innerHTML = "";

      const toolbar = document.createElement("div");
      toolbar.className = "quiz-toolbar";

      const left = document.createElement("div");
      left.style.display = "flex";
      left.style.flexWrap = "wrap";
      left.style.alignItems = "center";
      left.style.gap = "0.5rem";
      left.innerHTML = `<label for="quiz-cat"><strong>Área (${list.length} preg.):</strong></label>`;
      const select = document.createElement("select");
      select.id = "quiz-cat";
      select.className = "quiz-select";
      cats.forEach((c) => {
        const opt = document.createElement("option");
        opt.value = c;
        opt.textContent = c;
        if (c === currentCat) opt.selected = true;
        select.appendChild(opt);
      });
      select.addEventListener("change", () => {
        setCategory(select.value);
        draw();
      });
      left.appendChild(select);

      const timerBadge = document.createElement("span");
      timerBadge.className = "stat-pill";
      timerBadge.style.display = "none";
      left.appendChild(timerBadge);

      const right = document.createElement("div");
      right.style.display = "flex";
      right.style.flexWrap = "wrap";
      right.style.gap = "0.45rem";

      const timerBtn = document.createElement("button");
      timerBtn.type = "button";
      timerBtn.className = "study-btn";
      timerBtn.style.background = "#7c3aed";
      timerBtn.style.borderColor = "#7c3aed";
      timerBtn.textContent = "⏱️ Simulacro 15:00";

      const shuffleBtn = document.createElement("button");
      shuffleBtn.type = "button";
      shuffleBtn.className = "study-btn";
      shuffleBtn.style.background = "#0284c7";
      shuffleBtn.style.borderColor = "#0284c7";
      shuffleBtn.textContent = "🔀 Mezclar";

      const checkBtn = document.createElement("button");
      checkBtn.type = "button";
      checkBtn.className = "study-btn";
      checkBtn.textContent = "Corregir Test";

      const retryWrongBtn = document.createElement("button");
      retryWrongBtn.type = "button";
      retryWrongBtn.className = "study-btn";
      retryWrongBtn.style.background = "#d97706";
      retryWrongBtn.style.borderColor = "#d97706";
      retryWrongBtn.style.display = "none";

      const resetBtn = document.createElement("button");
      resetBtn.type = "button";
      resetBtn.className = "study-btn";
      resetBtn.style.background = "#475569";
      resetBtn.style.borderColor = "#475569";
      resetBtn.textContent = "Reiniciar";

      right.appendChild(timerBtn);
      right.appendChild(shuffleBtn);
      right.appendChild(checkBtn);
      right.appendChild(retryWrongBtn);
      right.appendChild(resetBtn);
      toolbar.appendChild(left);
      toolbar.appendChild(right);
      root.appendChild(toolbar);

      const cards = [];
      list.forEach((item, idx) => {
        const card = document.createElement("div");
        card.className = "quiz-card";
        const h4 = document.createElement("h4");
        h4.textContent = `${idx + 1}. [${item.cat}] ${item.q}`;
        card.appendChild(h4);

        const optsDiv = document.createElement("div");
        optsDiv.className = "quiz-options";

        item.opts.forEach((optText, oi) => {
          const lbl = document.createElement("label");
          lbl.className = "quiz-option";
          const inp = document.createElement("input");
          inp.type = "radio";
          inp.name = `q_${idx}`;
          inp.value = String(oi);
          const span = document.createElement("span");
          span.textContent = optText;
          lbl.appendChild(inp);
          lbl.appendChild(span);
          optsDiv.appendChild(lbl);
        });

        const fb = document.createElement("div");
        fb.className = "quiz-feedback";
        card.appendChild(optsDiv);
        card.appendChild(fb);
        root.appendChild(card);
        cards.push({ item, optsDiv, fb });
      });

      const banner = document.createElement("div");
      banner.className = "quiz-result-banner";
      root.appendChild(banner);

      function gradeAll() {
        stopTimer();
        let hits = 0;
        const wrongItems = [];
        cards.forEach(({ item, optsDiv, fb }, idx) => {
          const labels = optsDiv.querySelectorAll("label.quiz-option");
          labels.forEach((l) => l.classList.remove("correct", "wrong"));
          const chosen = optsDiv.querySelector(`input[name="q_${idx}"]:checked`);
          const chosenIdx = chosen ? Number(chosen.value) : -1;

          labels[item.ans].classList.add("correct");
          if (chosenIdx === item.ans) {
            hits++;
            fb.innerHTML = `✅ <strong>Correcto.</strong> ${escapeHtml(item.exp)}`;
          } else {
            wrongItems.push(item);
            if (chosenIdx >= 0) labels[chosenIdx].classList.add("wrong");
            fb.innerHTML = `❌ <strong>Incorrecto.</strong> ${escapeHtml(item.exp)}`;
          }
          fb.style.display = "block";
        });

        const nota = (hits / cards.length) * 10;
        saveQuizStats(nota);
        window.dispatchEvent(new CustomEvent("asir:quiz-graded", {
          detail: { area: currentCat, score: nota.toFixed(1), hits, total: cards.length }
        }));
        banner.textContent = `Resultado: ${hits} / ${cards.length} aciertos — Nota: ${nota.toFixed(1)} / 10`;
        banner.style.display = "block";

        if (wrongItems.length > 0) {
          retryWrongBtn.textContent = `🔁 Repasar fallos (${wrongItems.length})`;
          retryWrongBtn.style.display = "inline-block";
          retryWrongBtn.onclick = () => {
            currentList = wrongItems;
            draw();
          };
        } else {
          retryWrongBtn.style.display = "none";
        }
      }

      timerBtn.addEventListener("click", () => {
        stopTimer();
        remainingSec = 15 * 60;
        timerBadge.style.display = "inline-block";
        timerBadge.textContent = `⏱️ ${formatTime(remainingSec)}`;
        timerBtn.disabled = true;
        timerBtn.style.opacity = "0.6";
        timerId = setInterval(() => {
          remainingSec--;
          timerBadge.textContent = `⏱️ ${formatTime(Math.max(0, remainingSec))}`;
          if (remainingSec <= 0) {
            gradeAll();
          }
        }, 1000);
      });

      shuffleBtn.addEventListener("click", () => {
        currentList = shuffleArray(currentList);
        draw();
      });

      checkBtn.addEventListener("click", gradeAll);

      resetBtn.addEventListener("click", () => {
        setCategory(currentCat);
        draw();
      });
    }

    draw();
  }

  function renderFlashcards() {
    const fcRoot = document.getElementById("asir-flashcards-root");
    if (!fcRoot) return;

    let idx = 0;
    let flipped = false;

    function drawCard() {
      const item = FLASHCARDS[idx];
      fcRoot.innerHTML = `
        <div class="flashcard ${flipped ? "flipped" : ""}" id="fc-card" title="Haz clic para voltear">
          <div class="flashcard-kicker">${flipped ? "RESPUESTA" : "CONCEPTO / PREGUNTA"} (${idx + 1} / ${FLASHCARDS.length})</div>
          <div class="flashcard-body">${escapeHtml(flipped ? item.back : item.front)}</div>
          <div class="flashcard-hint">Haz clic en la tarjeta para ${flipped ? "ver la pregunta" : "ver la respuesta"}</div>
        </div>
        <div class="fc-controls">
          <button type="button" class="study-btn" id="fc-prev" style="background:#475569;border-color:#475569;">← Anterior</button>
          <button type="button" class="study-btn" id="fc-flip">🔄 Voltear</button>
          <button type="button" class="study-btn" id="fc-next">Siguiente →</button>
        </div>
      `;

      document.getElementById("fc-card").addEventListener("click", () => {
        flipped = !flipped;
        drawCard();
      });
      document.getElementById("fc-flip").addEventListener("click", () => {
        flipped = !flipped;
        drawCard();
      });
      document.getElementById("fc-prev").addEventListener("click", () => {
        idx = (idx - 1 + FLASHCARDS.length) % FLASHCARDS.length;
        flipped = false;
        drawCard();
      });
      document.getElementById("fc-next").addEventListener("click", () => {
        idx = (idx + 1) % FLASHCARDS.length;
        flipped = false;
        drawCard();
      });
    }

    drawCard();
  }

  function init() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
    renderQuiz();
    renderFlashcards();
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(init);
  } else {
    document.addEventListener("DOMContentLoaded", init);
  }
})();
