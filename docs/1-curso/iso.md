---
tags:
  - 1º Curso
  - Sistemas
  - Linux
  - Windows Server
---

# Implantación de Sistemas Operativos (ISO)

<span class="badge badge-theory">Base de 1º ASIR</span>
<span class="badge badge-practice">Linux &amp; Windows Server</span>

Apuntes sobre instalación, almacenamiento, gestión de usuarios, permisos, procesos y administración inicial en GNU/Linux (Debian/Ubuntu) y Windows Server.

---

## 🎯 Objetivos de Estudio

- [x] Diferenciar esquemas de particionado (**MBR vs GPT**) y gestionar volúmenes lógicos con **LVM**.
- [x] Dominar los permisos clásicos (`chmod`, `chown`, `umask`) y permisos especiales (`SUID`, `SGID`, `Sticky Bit`).
- [x] Administrar usuarios, grupos y procesos en Linux desde terminal.
- [x] Conocer los conceptos básicos de **Active Directory (AD DS)**, **GPO** y **PowerShell** en Windows Server.

---

## 1. Almacenamiento, Particionado y LVM

| Esquema | Límite de tamaño por disco | Particiones primarias máximas | Arranque habitual |
| :--- | :--- | :--- | :--- |
| **MBR** | 2 TB | 4 primarias (o 3 primarias + 1 extendida) | BIOS Legacy |
| **GPT** | > 2 TB (hasta 9,4 ZB) | 128 particiones (sin distinción primaria/extendida) | UEFI |

### Flujo de LVM (*Logical Volume Manager*)

```mermaid
flowchart LR
    PV["1. Physical Volumes (PV)<br/>Discos o particiones (/dev/sdb1)"] --> VG["2. Volume Group (VG)<br/>Pool unificado de almacenamiento"]
    VG --> LV["3. Logical Volumes (LV)<br/>Particiones flexibles (/dev/vg_datos/lv_web)"]
    LV --> FS["4. Sistema de ficheros<br/>mkfs.ext4 / mkfs.xfs + mount"]
```

```bash
# Comprobar discos, particiones y espacio montado
lsblk -f
df -h
free -m

# Crear volumen físico, grupo de volúmenes y volumen lógico (10 GB)
sudo pvcreate /dev/sdb1
sudo vgcreate vg_datos /dev/sdb1
sudo lvcreate -L 10G -n lv_web vg_datos
sudo mkfs.ext4 /dev/vg_datos/lv_web
```

---

## 2. Usuarios, Grupos y Permisos en GNU/Linux

### 2.1 Ficheros clave de cuentas

- `/etc/passwd`: Información básica de cada usuario (`usuario:x:UID:GID:comentario:home:shell`).
- `/etc/shadow`: Contraseñas cifradas (hash) y políticas de caducidad (solo legible por `root`).
- `/etc/group`: Definición de grupos y sus miembros secundarios.

```bash
# Crear usuario con directorio personal y shell bash, y añadirlo a un grupo
sudo useradd -m -s /bin/bash -G sudo operador1
sudo passwd operador1
```

### 2.2 Permisos básicos y especiales

| Valor octal | Simbólico | Significado en ficheros | Significado en directorios |
| :---: | :---: | :--- | :--- |
| `4` | `r` | Lectura del contenido | Listar archivos (`ls`) |
| `2` | `w` | Modificar el archivo | Crear, renombrar o borrar archivos dentro |
| `1` | `x` | Ejecutar como programa/script | Entrar al directorio (`cd`) y acceder a inodos |

- **Permisos especiales:**
    - `SUID` (`4xxx`, ej. `4755`): El ejecutable corre con los privilegios del **propietario** (como `/usr/bin/passwd`).
    - `SGID` (`2xxx`, ej. `2770`): En un directorio, los archivos nuevos heredan el **grupo** de la carpeta.
    - `Sticky Bit` (`1xxx`, ej. `1777` en `/tmp`): Solo el propietario del archivo (o `root`) puede borrarlo aunque la carpeta tenga escritura para todos.

```bash
# Permisos y propietarios
chmod 755 script.sh
chmod u+x,go-w script.sh
chown operador1:www-data archivo.txt
```

---

## 3. Gestión de Procesos y Arranque

```bash
# Inspección de procesos
ps aux | grep nginx
top
htop

# Señales más frecuentes con kill
kill -15 <PID>   # SIGTERM: cierre ordenado (por defecto)
kill -9 <PID>    # SIGKILL: terminación forzosa inmediata
```

---

## 4. Windows Server y PowerShell Básico

- **Active Directory Domain Services (AD DS):** Base de datos de directorio que centraliza cuentas de usuario, equipos, grupos y **Unidades Organizativas (OU)**.
- **Directivas de Grupo (GPO):** Reglas centralizadas para aplicar configuraciones de seguridad, mapeo de unidades o restricciones a usuarios y equipos del dominio.
- **PowerShell básico:**

    ```powershell
    # Servicios en ejecución
    Get-Service | Where-Object {$_.Status -eq "Running"}

    # Listar usuarios de Active Directory
    Get-ADUser -Filter * -Properties Department | Select-Object Name, SamAccountName, Department
    ```

---

## 📝 Chuleta Rápida de Examen

| Concepto | Respuesta directa |
| :--- | :--- |
| **¿Qué comando muestra discos y puntos de montaje?** | `lsblk` (bloques) y `df -h` (espacio en particiones montadas). |
| **¿Qué permiso tiene `drwxrwxrwt` (`/tmp`)?** | `1777` (lectura/escritura/ejecución para todos + **Sticky Bit**). |
| **¿Diferencia entre `kill -15` y `kill -9`?** | `-15` (SIGTERM) pide cierre ordenado; `-9` (SIGKILL) mata el proceso sin dejarle guardar ni limpiar. |

---

## ❓ Test de Autoevaluación

??? question "Un directorio compartido de departamento tiene permisos `2770` y pertenece al grupo `contabilidad`. ¿Qué efecto tiene el dígito `2` inicial?"
    **Respuesta**: Activa el bit **SGID** sobre el directorio: cualquier archivo o subcarpeta nueva que cree un usuario dentro heredará automáticamente el grupo `contabilidad` en lugar del grupo primario del usuario.

??? question "¿Por qué en un disco de 4 TB debemos usar tabla de particiones GPT en lugar de MBR?"
    **Respuesta**: Porque **MBR** está limitado a discos de hasta **2 TB** (direcciones de 32 bits) y un máximo de 4 particiones primarias, mientras que **GPT** soporta discos muy superiores a 2 TB y hasta 128 particiones por defecto.

??? question "¿En qué archivo de Linux se almacenan los hashes de las contraseñas de los usuarios locales?"
    **Respuesta**: En `/etc/shadow` (con permisos restringidos para que los usuarios normales no puedan leer los hashes, a diferencia de `/etc/passwd`).
