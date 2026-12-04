---
tags:
  - Redes
  - Linux
  - Servicios (SRI)
---

# Servicios de Red e Internet (SRI)

<span class="badge badge-theory">Infraestructura de Red</span>
<span class="badge badge-practice">DNS, DHCP, Web &amp; SSH</span>

Configuración, diagnóstico y securización de los servicios esenciales de infraestructura en Linux: **DNS (Bind9)**, **DHCP**, **HTTP/HTTPS (Apache2 / Nginx)**, **SSH/SFTP** y **FTP**.

---

## 🎯 Objetivos de Estudio

- [x] Configurar zonas directas e inversas en **Bind9** y verificar su sintaxis antes de recargar.
- [x] Implementar asignación dinámica y reservas por MAC en servidores **DHCP** (`isc-dhcp-server` / **Kea**).
- [x] Configurar **Virtual Hosts** y certificados **TLS/SSL** en servidores web (Apache2 / Nginx).
- [x] Securizar el acceso remoto con **SSH** (autenticación por clave pública, deshabilitar `root`) y transferencias con **SFTP**.

---

## 1. Servidor DNS (Bind9)

El servicio **DNS** traduce nombres de dominio a direcciones IP (**zona directa**) y direcciones IP a nombres (**zona inversa**). Escucha en el puerto **53 UDP** (consultas estándar) y **53 TCP** (transferencias de zona y respuestas grandes).

```mermaid
flowchart LR
    Cliente["Cliente (192.168.10.50)"] -->|"1. Consulta ¿IP de web.empresa.lan?"| Bind["Bind9 (192.168.10.10:53)"]
    Bind -->|"2. Si es zona local -> lee db.empresa.lan"| Local["Respuesta autoritativa"]
    Bind -->|"3. Si es dominio externo -> Forwarder"| Ext["DNS externo (1.1.1.1 / 8.8.8.8)"]
```

- Archivos principales en `/etc/bind/`:
    - `named.conf.options`: Reenviadores (*forwarders*), control de recursividad (`allow-query`) y escuchas.
    - `named.conf.local`: Declaración de zonas directas e inversas (`type master; file "...";`).
    - `/etc/bind/db.midominio.lan`: Registros de zona (`SOA`, `NS`, `A`, `AAAA`, `CNAME`, `MX`, `TXT`).

=== "Declaración (`/etc/bind/named.conf.local`)"
    ```text
    zone "midominio.lan" {
        type master;
        file "/etc/bind/db.midominio.lan";
    };

    zone "10.168.192.in-addr.arpa" {
        type master;
        file "/etc/bind/db.10.168.192";
    };
    ```

=== "Zona Directa (`db.midominio.lan`)"
    ```text
    $TTL 86400
    @   IN  SOA ns1.midominio.lan. admin.midominio.lan. (
            2026120401 ; Serial (YYYYMMDDNN)
            3600       ; Refresh
            900        ; Retry
            604800     ; Expire
            86400 )    ; Negative Cache TTL

    @       IN  NS      ns1.midominio.lan.
    @       IN  MX  10  mail.midominio.lan.

    ns1     IN  A       192.168.10.10
    srvweb  IN  A       192.168.10.20
    mail    IN  A       192.168.10.30
    www     IN  CNAME   srvweb.midominio.lan.
    ```

=== "Zona Inversa (`db.10.168.192`)"
    ```text
    $TTL 86400
    @   IN  SOA ns1.midominio.lan. admin.midominio.lan. (
            2026120401
            3600
            900
            604800
            86400 )

    @       IN  NS      ns1.midominio.lan.
    10      IN  PTR     ns1.midominio.lan.
    20      IN  PTR     srvweb.midominio.lan.
    30      IN  PTR     mail.midominio.lan.
    ```

### Comprobación obligatoria antes de reiniciar Bind9

```bash
# Comprobación de sintaxis de configuración y zonas
sudo named-checkconf
sudo named-checkzone midominio.lan /etc/bind/db.midominio.lan
sudo named-checkzone 10.168.192.in-addr.arpa /etc/bind/db.10.168.192
sudo systemctl reload bind9

# Pruebas de resolución desde cliente o servidor
dig @127.0.0.1 srvweb.midominio.lan A
dig @127.0.0.1 -x 192.168.10.20   # Consulta inversa (PTR)
```

---

## 2. Servidor DHCP (ISC-DHCP / Kea)

Asigna automáticamente IP, máscara, puerta de enlace (`routers`) y servidores DNS (`domain-name-servers`) mediante el ciclo de 4 mensajes **DORA** (**D**iscover $\rightarrow$ **O**ffer $\rightarrow$ **R**equest $\rightarrow$ **A**cknowledge) sobre los puertos **67/UDP** (servidor) y **68/UDP** (cliente).

```text
# Ejemplo de subred y reserva estática por MAC en /etc/dhcp/dhcpd.conf
subnet 192.168.10.0 netmask 255.255.255.0 {
    range 192.168.10.50 192.168.10.150;
    option routers 192.168.10.1;
    option domain-name-servers 192.168.10.10;
    default-lease-time 3600;
    max-lease-time 7200;
}

host impresora-taller {
    hardware ethernet 00:11:22:33:44:55;
    fixed-address 192.168.10.25;
}
```

- Verificación del estado del servicio:

    ```bash
    sudo dhcpd -t -cf /etc/dhcp/dhcpd.conf
    sudo systemctl status isc-dhcp-server
    sudo journalctl -u isc-dhcp-server -f
    ```

!!! warning "Regla básica de DHCP en LAN"
    Debe existir **un único servidor DHCP activo** por segmento de red (salvo configuraciones en alta disponibilidad/failover). Dos servidores DHCP compitiendo provocan conflictos de IP y puertas de enlace erróneas.

---

## 3. Servidores Web (Apache2 / Nginx) y HTTPS

Permiten alojar múltiples dominios en una misma IP mediante **Virtual Hosts** (Apache) o **Server Blocks** (Nginx), publicando contenido en HTTP (**80/TCP**) y HTTPS (**443/TCP**).

=== "Apache2 (`/etc/apache2/sites-available/miweb.conf`)"
    ```apache
    <VirtualHost *:80>
        ServerName www.midominio.lan
        Redirect permanent / https://www.midominio.lan/
    </VirtualHost>

    <VirtualHost *:443>
        ServerName www.midominio.lan
        DocumentRoot /var/www/miweb

        SSLEngine on
        SSLCertificateFile    /etc/ssl/certs/miweb.crt
        SSLCertificateKeyFile /etc/ssl/private/miweb.key
    </VirtualHost>
    ```

=== "Nginx (`/etc/nginx/sites-available/miweb`)"
    ```nginx
    server {
        listen 80;
        server_name www.midominio.lan;
        return 301 https://$host$request_uri;
    }

    server {
        listen 443 ssl;
        server_name www.midominio.lan;
        root /var/www/miweb;
        index index.html index.php;

        ssl_certificate     /etc/ssl/certs/miweb.crt;
        ssl_certificate_key /etc/ssl/private/miweb.key;
    }
    ```

```bash
# Flujo estándar en Debian/Ubuntu con Apache2 / Nginx
sudo a2ensite miweb.conf && sudo a2enmod ssl rewrite
sudo apache2ctl configtest && sudo systemctl reload apache2
sudo nginx -t && sudo systemctl reload nginx
```

---

## 4. Acceso Remoto Seguro (SSH) y Transferencia (SFTP vs FTP)

- **FTP tradicional (21/TCP):** Envía usuario, contraseña y datos **en texto claro**; hoy se evita o se sustituye por **FTPS** (FTP sobre TLS) o **SFTP** (transferencia cifrada sobre SSH en el puerto **22/TCP**).
- **Hardening básico de `/etc/ssh/sshd_config`:**

```text
Port 22
PermitRootLogin no
PasswordAuthentication no
PubkeyAuthentication yes
AllowUsers admin_asir
```

```bash
# Generar par de claves Ed25519 en el cliente y copiar la pública al servidor
ssh-keygen -t ed25519
ssh-copy-id admin_asir@192.168.10.10

# Validar configuración SSH antes de reiniciar
sudo sshd -t && sudo systemctl reload ssh
```

---

## 5. Correo Electrónico (SMTP, IMAP/POP3 y Seguridad DNS)

El correo electrónico separa el envío (**MUA $\rightarrow$ MTA $\rightarrow$ MTA**, con **Postfix**) de la recepción (**MDA**, con **Dovecot**):

| Protocolo | Función | Puerto sin cifrar | Puerto cifrado (TLS/STARTTLS) |
| :--- | :--- | :---: | :---: |
| **SMTP** | Envío y transferencia entre servidores (MTA) | `25` (entre servidores) | `465` (SMTPS) / `587` (Submission) |
| **IMAP** | Lectura sincronizada en servidor (mantiene carpetas) | `143` | `993` (IMAPS) |
| **POP3** | Descarga local de mensajes (borra del servidor por defecto) | `110` | `995` (POP3S) |

### Registros DNS esenciales contra suplantación (*Anti-Spam*)

- **`MX`:** indica qué servidor recibe el correo del dominio.
- **`SPF` (TXT):** lista las IPs o servidores autorizados a enviar correo en nombre del dominio.
- **`DKIM` (TXT):** firma criptográfica del mensaje con clave privada para verificar integridad y origen.
- **`DMARC` (TXT):** política que indica qué hacer si fallan SPF o DKIM (`none`, `quarantine`, `reject`) y dónde enviar informes.

---

## 6. Servidores Proxy (Directo vs. Proxy Inverso)

- **Proxy directo (ej. Squid, puerto `3128/TCP`):** se coloca delante de los **clientes** de la LAN para filtrar navegación web, aplicar ACLs por horario/dominio y cachear contenido estático.
- **Proxy inverso (ej. Nginx / Nginx Proxy Manager):** se coloca delante de los **servidores** (DMZ) para terminar el cifrado TLS/HTTPS, ocultar las IPs internas y repartir tráfico (*load balancing*) hacia aplicaciones backend.

```nginx
# Ejemplo básico de proxy inverso en Nginx hacia aplicación interna en puerto 8080
location / {
    proxy_pass http://127.0.0.1:8080;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
}
```

---

## 📝 Chuleta Rápida de Examen

| Servicio | Puerto(s) | Comando de validación |
| :--- | :---: | :--- |
| **DNS (Bind9)** | `53/UDP` y `53/TCP` | `named-checkconf` y `named-checkzone` |
| **DHCP** | `67/UDP` (srv) y `68/UDP` (cli) | `dhcpd -t` / `kea-dhcp4 -t` |
| **HTTP / HTTPS** | `80/TCP` y `443/TCP` | `apache2ctl configtest` / `nginx -t` |
| **SSH / SFTP** | `22/TCP` | `sshd -t` |
| **SMTP / IMAPS** | `25, 587` / `993` | `postfix check` / `doveconf -n` |
| **Proxy (Squid)** | `3128/TCP` | `squid -k parse` |

---

## ❓ Test de Autoevaluación

??? question "¿Qué diferencia hay entre el puerto `25` y el puerto `587` en SMTP?"
    **Respuesta**: El puerto **`25/TCP`** se usa para el intercambio de correo entre servidores (MTA a MTA), mientras que el puerto **`587/TCP`** (*Submission*) se utiliza para que los clientes de correo autenticados envíen mensajes hacia su servidor saliente.

??? question "¿Qué registro DNS permite al servidor receptor comprobar que un correo no ha sido manipulado mediante firma criptográfica?"
    **Respuesta**: El registro **`DKIM`** (complementado con **`SPF`** para autorizar la IP emisora y **`DMARC`** para definir la política ante fallos).

??? question "¿Qué diferencia hay entre un proxy directo (Squid) y un proxy inverso (Nginx)?"
    **Respuesta**: El **proxy directo** protege y controla a los **clientes internos** que salen a Internet; el **proxy inverso** protege y distribuye tráfico hacia los **servidores internos** publicados hacia el exterior.

---

## ❓ Test de Autoevaluación

??? question "¿Qué ocurre en la red si un cliente solicita una IP por DHCP y hay dos servidores DHCP distintos respondiendo en la misma subred?"
    **Respuesta**: El cliente aceptará la primera oferta (`DHCPOFFER`) que reciba, provocando asignaciones impredecibles, posibles **duplicidades de IP** o entrega de servidores DNS/gateways incorrectos a parte de los equipos.

??? question "¿Qué registro DNS de una zona inversa permite traducir la IP `192.168.10.20` al nombre `srvweb.midominio.lan.`?"
    **Respuesta**: Un registro **`PTR`** dentro de la zona inversa `10.168.192.in-addr.arpa`.

??? question "¿Por qué se recomienda desactivar `PasswordAuthentication` en SSH cuando ya se usan claves públicas?"
    **Respuesta**: Porque elimina la superficie de ataque por **fuerza bruta y diccionario** contra contraseñas, exigiendo obligatoriamente la posesión de la clave privada criptográfica autorizada.
