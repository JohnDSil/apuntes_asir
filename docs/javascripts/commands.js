(function () {
  const COMMANDS = [
    { cat: "Redes", cmd: "ss -tulpn", desc: "Ver puertos TCP/UDP en escucha y proceso dueño (reemplazo de netstat)" },
    { cat: "Redes", cmd: "nmap -sV 192.168.1.50", desc: "Escanear puertos abiertos y versiones de servicios en un host remoto" },
    { cat: "Redes", cmd: "dig @127.0.0.1 srvweb.midominio.lan A", desc: "Consultar registro A en Bind9 local" },
    { cat: "Redes", cmd: "dig @127.0.0.1 -x 192.168.10.20", desc: "Consulta DNS inversa (PTR)" },
    { cat: "Redes", cmd: "sudo named-checkconf && sudo named-checkzone midominio.lan /etc/bind/db.midominio.lan", desc: "Validar sintaxis y zona de Bind9 antes de recargar" },
    { cat: "Redes", cmd: "sudo dhcpd -t -cf /etc/dhcp/dhcpd.conf", desc: "Comprobar sintaxis de ISC-DHCP" },
    { cat: "Redes", cmd: "sudo apache2ctl configtest && sudo systemctl reload apache2", desc: "Validar VirtualHosts de Apache2 y recargar" },
    { cat: "Redes", cmd: "sudo nginx -t && sudo systemctl reload nginx", desc: "Validar configuración de Nginx y recargar" },
    { cat: "Linux", cmd: "chmod 2770 /srv/compartido && chown :sistemas /srv/compartido", desc: "Activar SGID en carpeta para heredar grupo en archivos nuevos" },
    { cat: "Linux", cmd: "lsblk -f && df -h", desc: "Listar discos, particiones, sistemas de ficheros y espacio montado" },
    { cat: "Linux", cmd: "du -sh * | sort -h", desc: "Ver tamaño de carpetas ordenado de menor a mayor" },
    { cat: "Linux", cmd: "journalctl -u nginx -f", desc: "Seguir logs en tiempo real de un servicio systemd" },
    { cat: "Linux", cmd: "systemctl list-timers --all", desc: "Listar temporizadores systemd activos y su próxima ejecución" },
    { cat: "Linux", cmd: "bash -n script.sh", desc: "Comprobar sintaxis de script Bash sin ejecutarlo" },
    { cat: "Linux", cmd: "testparm", desc: "Validar configuración de Samba (/etc/samba/smb.conf)" },
    { cat: "Linux", cmd: "sudo exportfs -ra && sudo exportfs -v", desc: "Aplicar y verificar directorios exportados por NFS" },
    { cat: "Seguridad", cmd: "sudo ufw allow from 192.168.20.0/24 to any port 22 proto tcp", desc: "Permitir SSH en UFW solo desde la subred LAN" },
    { cat: "Seguridad", cmd: "sudo sshd -t && sudo systemctl reload ssh", desc: "Comprobar configuración de servidor SSH antes de recargar" },
    { cat: "Seguridad", cmd: "ssh-keygen -t ed25519 && ssh-copy-id usuario@192.168.10.10", desc: "Generar clave Ed25519 y copiarla al servidor remoto" },
    { cat: "Seguridad", cmd: "sha256sum imagen_forense.dd", desc: "Calcular hash SHA-256 para verificar integridad / cadena de custodia" },
    { cat: "Docker", cmd: "docker compose up -d && docker compose ps", desc: "Levantar stack en segundo plano y ver estado de contenedores" },
    { cat: "Docker", cmd: "docker compose logs -f db", desc: "Ver logs en tiempo real del servicio db en Docker Compose" },
    { cat: "Docker", cmd: "docker compose exec db mysqldump -u root -p web_db > backup.sql", desc: "Exportar base de datos desde contenedor MariaDB/MySQL" },
    { cat: "Oracle", cmd: "ALTER USER alumno QUOTA UNLIMITED ON USERS;", desc: "Asignar cuota en tablespace USERS (evita ORA-01950)" },
    { cat: "Oracle", cmd: "SET SERVEROUTPUT ON;", desc: "Activar salida por consola para DBMS_OUTPUT en SQL*Plus" },
    { cat: "Git", cmd: "git fetch origin && git status", desc: "Descargar cambios remotos sin tocar el directorio de trabajo" },
    { cat: "Git", cmd: "git restore --staged archivo.txt", desc: "Sacar un archivo del Staging Area sin perder cambios locales" },
    { cat: "Git", cmd: "git log --oneline --graph --decorate -n 15", desc: "Ver historial compacto de commits y ramas en consola" },
    { cat: "Git", cmd: "git switch -c feature/nueva-unidad", desc: "Crear y cambiar a una nueva rama de trabajo" },
    { cat: "Redes", cmd: "ip -br a && ip r", desc: "Ver interfaces de red con sus IPs de forma resumida y tabla de rutas" },
    { cat: "Redes", cmd: "sudo tcpdump -i eth0 port 53 -nn", desc: "Capturar tráfico DNS en tiempo real sin resolver nombres" },
    { cat: "Redes", cmd: "sudo a2ensite web.conf && sudo a2enmod ssl rewrite", desc: "Habilitar VirtualHost y módulos SSL/Rewrite en Apache2" },
    { cat: "Redes", cmd: "curl -I https://midominio.lan", desc: "Comprobar cabeceras HTTP y código de respuesta de un servidor web" },
    { cat: "Linux", cmd: "sudo rsync -avz --delete /srv/datos/ /mnt/backup/", desc: "Sincronizar copia incremental local o remota conservando permisos" },
    { cat: "Linux", cmd: "tar -czvf backup_$(date +%F).tar.gz /etc/nginx /var/www", desc: "Empaquetar y comprimir en .tar.gz con la fecha actual" },
    { cat: "Linux", cmd: "sudo visudo", desc: "Editar /etc/sudoers comprobando errores de sintaxis antes de guardar" },
    { cat: "Linux", cmd: "sudo ldapsearch -x -b 'dc=empresa,dc=lan'", desc: "Consultar entradas en un directorio OpenLDAP mediante búsqueda simple" },
    { cat: "Linux", cmd: "sudo repquota -a", desc: "Mostrar resumen de cuotas de disco usadas por usuarios y grupos" },
    { cat: "Seguridad", cmd: "sudo ufw status numbered", desc: "Listar reglas del cortafuegos UFW numeradas para poder borrar por índice" },
    { cat: "Seguridad", cmd: "sudo fail2ban-client status sshd", desc: "Ver IPs baneadas y estado de la jaula SSH en Fail2Ban" },
    { cat: "Seguridad", cmd: "openssl x509 -in cert.crt -text -noout", desc: "Inspeccionar fechas de validez, emisor y SAN de un certificado X.509" },
    { cat: "Docker", cmd: "docker compose up -d --build", desc: "Reconstruir imágenes desde Dockerfile y levantar contenedores" },
    { cat: "Docker", cmd: "docker exec -it contenedor bash", desc: "Abrir una shell interactiva dentro de un contenedor en ejecución" },
    { cat: "Docker", cmd: "docker system df && docker image prune -f", desc: "Revisar espacio usado por Docker y limpiar imágenes huérfanas" },
    { cat: "Oracle", cmd: "SELECT tablespace_name, status FROM dba_tablespaces;", desc: "Listar tablespaces existentes y su estado en Oracle" },
    { cat: "Oracle", cmd: "CREATE USER alumno IDENTIFIED BY \"Clave#2026\" DEFAULT TABLESPACE USERS;", desc: "Crear usuario nuevo en Oracle asignando tablespace por defecto" }
  ];

  function renderCommandFinder() {
    const root = document.getElementById("asir-cmd-finder");
    if (!root) return;

    const cats = ["Todas", ...new Set(COMMANDS.map((c) => c.cat))];
    let query = "";
    let cat = "Todas";

    root.innerHTML = `
      <div class="quiz-toolbar">
        <input id="cmd-search-input" class="quiz-select" type="search" placeholder="Buscar comando o tarea (ej: puerto, bind, docker, quota, samba)..." style="flex:1;min-width:240px;">
        <select id="cmd-cat-select" class="quiz-select">
          ${cats.map((c) => `<option value="${c}">${c}</option>`).join("")}
        </select>
      </div>
      <div id="cmd-results"></div>
    `;

    const inp = document.getElementById("cmd-search-input");
    const sel = document.getElementById("cmd-cat-select");
    const res = document.getElementById("cmd-results");

    function update() {
      const q = query.trim().toLowerCase();
      const filtered = COMMANDS.filter((item) => {
        const matchCat = cat === "Todas" || item.cat === cat;
        const matchQ = !q || item.cmd.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q) || item.cat.toLowerCase().includes(q);
        return matchCat && matchQ;
      });

      if (filtered.length === 0) {
        res.innerHTML = `<p>No hay comandos que coincidan con <code>${q}</code>.</p>`;
        return;
      }

      res.innerHTML = filtered
        .map(
          (item, i) => `
          <div class="cmd-item">
            <div class="cmd-item-head">
              <span class="tag tag-blue">${item.cat}</span>
              <span class="cmd-desc">${item.desc}</span>
              <button type="button" class="cmd-copy-btn" data-idx="${i}">Copiar</button>
            </div>
            <pre><code>${item.cmd.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</code></pre>
          </div>
        `
        )
        .join("");

      res.querySelectorAll(".cmd-copy-btn").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const item = filtered[Number(btn.dataset.idx)];
          try {
            await navigator.clipboard.writeText(item.cmd);
            btn.textContent = "✅ Copiado";
            setTimeout(() => (btn.textContent = "Copiar"), 1400);
          } catch {
            btn.textContent = "Error";
          }
        });
      });
    }

    inp.addEventListener("input", () => {
      query = inp.value;
      update();
    });
    sel.addEventListener("change", () => {
      cat = sel.value;
      update();
    });

    update();
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(renderCommandFinder);
  } else {
    document.addEventListener("DOMContentLoaded", renderCommandFinder);
  }
})();
