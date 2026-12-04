---
tags:
  - Redes
  - Seguridad (SAD)
  - Examen
---

# 🌐 Puertos, Protocolos y Servicios ASIR

Referencia rápida de los puertos más preguntados en exámenes de **PAR**, **SRI**, **SAD**, **ASO**, **ASGBD** e **IAW**.

<div class="quiz-toolbar" style="margin-bottom:1rem;">
  <input id="ports-filter-input" class="quiz-select" type="search" placeholder="Filtrar por puerto, protocolo, servicio o ruta (ej: 443, DNS, ssh, mariadb)..." style="flex:1;min-width:240px;">
</div>

<table id="asir-ports-table">
  <thead>
    <tr>
      <th>Puerto / Proto</th>
      <th>Servicio</th>
      <th>Capa OSI</th>
      <th>Uso / Seguridad</th>
      <th>Fichero típico en Linux</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><code>20 / 21 TCP</code></td><td>FTP</td><td>Aplicación (L7)</td><td>Transferencia de ficheros sin cifrar (usar SFTP)</td><td><code>/etc/vsftpd.conf</code></td></tr>
    <tr><td><code>22 TCP</code></td><td>SSH / SFTP / SCP</td><td>Aplicación (L7)</td><td>Administración remota y transferencia cifrada</td><td><code>/etc/ssh/sshd_config</code></td></tr>
    <tr><td><code>23 TCP</code></td><td>Telnet</td><td>Aplicación (L7)</td><td>Consola remota en texto plano (obsoleto/inseguro)</td><td>—</td></tr>
    <tr><td><code>25 / 587 TCP</code></td><td>SMTP / Submission</td><td>Aplicación (L7)</td><td>Envío de correo entre servidores (25) o clientes (587+TLS)</td><td><code>/etc/postfix/main.cf</code></td></tr>
    <tr><td><code>53 UDP / TCP</code></td><td>DNS (Bind9)</td><td>Aplicación (L7)</td><td>UDP: consultas; TCP: transferencias de zona (AXFR)</td><td><code>/etc/bind/named.conf.local</code></td></tr>
    <tr><td><code>67 / 68 UDP</code></td><td>DHCP (DORA)</td><td>Aplicación (L7)</td><td>67 servidor, 68 cliente (asignación automática IPv4)</td><td><code>/etc/dhcp/dhcpd.conf</code></td></tr>
    <tr><td><code>80 TCP</code></td><td>HTTP</td><td>Aplicación (L7)</td><td>Web sin cifrar (redirigir 301 a 443/HTTPS)</td><td><code>/etc/apache2/sites-available/</code></td></tr>
    <tr><td><code>123 UDP</code></td><td>NTP / Chrony</td><td>Aplicación (L7)</td><td>Sincronización horaria (clave para Kerberos/AD y logs)</td><td><code>/etc/chrony/chrony.conf</code></td></tr>
    <tr><td><code>161 / 162 UDP</code></td><td>SNMP</td><td>Aplicación (L7)</td><td>Monitorización de red (161 consultas, 162 traps)</td><td><code>/etc/snmp/snmpd.conf</code></td></tr>
    <tr><td><code>389 / 636 TCP</code></td><td>LDAP / LDAPS</td><td>Aplicación (L7)</td><td>Servicio de directorio (OpenLDAP / Active Directory)</td><td><code>/etc/ldap/slapd.conf</code></td></tr>
    <tr><td><code>443 TCP</code></td><td>HTTPS (TLS)</td><td>Aplicación (L7)</td><td>Web cifrada sobre TLS 1.2/1.3</td><td><code>/etc/nginx/sites-available/</code></td></tr>
    <tr><td><code>445 TCP</code></td><td>SMB / CIFS (Samba)</td><td>Aplicación (L7)</td><td>Carpetas compartidas Windows/Linux</td><td><code>/etc/samba/smb.conf</code></td></tr>
    <tr><td><code>465 TCP</code></td><td>SMTPS</td><td>Aplicación (L7)</td><td>Envío de correo cifrado implícito (TLS)</td><td><code>/etc/postfix/master.cf</code></td></tr>
    <tr><td><code>514 UDP</code></td><td>Syslog</td><td>Aplicación (L7)</td><td>Envío centralizado de registros (logs)</td><td><code>/etc/rsyslog.conf</code></td></tr>
    <tr><td><code>993 TCP</code></td><td>IMAPS</td><td>Aplicación (L7)</td><td>Lectura de buzón de correo cifrada con TLS</td><td><code>/etc/dovecot/dovecot.conf</code></td></tr>
    <tr><td><code>1194 UDP</code></td><td>OpenVPN</td><td>Aplicación (L7)</td><td>Túnel VPN cifrado SSL/TLS</td><td><code>/etc/openvpn/server.conf</code></td></tr>
    <tr><td><code>1521 TCP</code></td><td>Oracle Net (Listener)</td><td>Aplicación (L7)</td><td>Conexiones de clientes a Oracle Database</td><td><code>listener.ora / tnsnames.ora</code></td></tr>
    <tr><td><code>2049 TCP/UDP</code></td><td>NFSv4</td><td>Aplicación (L7)</td><td>Compartición de sistemas de ficheros Linux/Unix</td><td><code>/etc/exports</code></td></tr>
    <tr><td><code>3306 TCP</code></td><td>MySQL / MariaDB</td><td>Aplicación (L7)</td><td>Conexiones SQL a MariaDB/MySQL</td><td><code>/etc/mysql/mariadb.conf.d/</code></td></tr>
    <tr><td><code>3389 TCP/UDP</code></td><td>RDP</td><td>Aplicación (L7)</td><td>Escritorio remoto Windows (proteger tras VPN)</td><td>—</td></tr>
    <tr><td><code>5432 TCP</code></td><td>PostgreSQL</td><td>Aplicación (L7)</td><td>Conexiones SQL a PostgreSQL</td><td><code>/etc/postgresql/*/main/pg_hba.conf</code></td></tr>
    <tr><td><code>9090 / 3000 TCP</code></td><td>Prometheus / Grafana</td><td>Aplicación (L7)</td><td>Métricas (9090) y paneles visuales (3000)</td><td><code>/etc/prometheus/prometheus.yml</code></td></tr>
  </tbody>
</table>

<script>
(function () {
  function initPortsFilter() {
    const inp = document.getElementById("ports-filter-input");
    const table = document.getElementById("asir-ports-table");
    if (!inp || !table) return;
    inp.addEventListener("input", function () {
      const q = inp.value.trim().toLowerCase();
      table.querySelectorAll("tbody tr").forEach((tr) => {
        tr.style.display = !q || tr.textContent.toLowerCase().includes(q) ? "" : "none";
      });
    });
  }
  if (typeof document$ !== "undefined") document$.subscribe(initPortsFilter);
  else document.addEventListener("DOMContentLoaded", initPortsFilter);
})();
</script>
