---
tags:
  - Sistemas (ASO)
  - Linux
  - Redes
---

# 4. Servicios de Directorio, Compartición en Red y Cuotas

<span class="badge badge-theory">Servicios en Red</span>
<span class="badge badge-practice">LDAP, Samba, NFS &amp; Quota</span>

Administración centralizada de usuarios con **OpenLDAP**, compartición de archivos multiplataforma (**Samba / SMB**), compartición nativa UNIX/Linux (**NFS**) y control de espacio por usuario o grupo mediante **cuotas de disco**.

---

## 🎯 Objetivos de Estudio

- [x] Comprender la estructura jerárquica del directorio **LDAP** (**DIT**, `dc`, `ou`, `cn`, `uid`) y las operaciones básicas (`ldapsearch`, `ldapadd`).
- [x] Configurar recursos compartidos **Samba (SMB)** en Linux accesibles desde Windows y Linux.
- [x] Exportar y montar directorios por red entre sistemas Linux mediante **NFS** (`/etc/exports`).
- [x] Limitar el espacio y el número de archivos por usuario/grupo con **cuotas de disco** (`quota`).

---

## 1. Servicio de Directorio: OpenLDAP

**LDAP** (*Lightweight Directory Access Protocol*) utiliza un árbol jerárquico llamado **DIT** (*Directory Information Tree*) optimizado para lecturas rápidas de identidades, grupos y atributos (puerto **389/TCP** sin cifrar o **636/TCP** con LDAPS).

```mermaid
flowchart TD
    Root["dc=empresa,dc=lan (Base DN)"] --> People["ou=People"]
    Root --> Groups["ou=Groups"]
    People --> U1["uid=ana,ou=People,dc=empresa,dc=lan"]
    People --> U2["uid=carlos,ou=People,dc=empresa,dc=lan"]
    Groups --> G1["cn=sistemas,ou=Groups,dc=empresa,dc=lan"]
```

### Archivo LDIF y comandos esenciales

```text
# ejemplo_usuario.ldif
dn: uid=ana,ou=People,dc=empresa,dc=lan
objectClass: inetOrgPerson
objectClass: posixAccount
cn: Ana Lopez
sn: Lopez
uid: ana
uidNumber: 10001
gidNumber: 10001
homeDirectory: /home/ana
loginShell: /bin/bash
```

```bash
# Añadir entrada desde fichero LDIF
ldapadd -x -D "cn=admin,dc=empresa,dc=lan" -W -f ejemplo_usuario.ldif

# Consultar todos los usuarios del directorio
ldapsearch -x -b "ou=People,dc=empresa,dc=lan" "(objectClass=posixAccount)"
```

---

## 2. Compartición Multiplataforma: Samba (SMB / CIFS)

**Samba** implementa el protocolo **SMB** (puerto **445/TCP**) para compartir carpetas e impresoras entre Linux y clientes Windows.

```ini
# Fragmento de /etc/samba/smb.conf
[Proyectos]
    comment = Carpeta compartida de proyectos ASIR
    path = /srv/samba/proyectos
    browseable = yes
    read only = no
    valid users = @sistemas
    create mask = 0660
    directory mask = 0770
```

```bash
# Crear usuario Samba (debe existir previamente como usuario del sistema)
sudo smbpasswd -a ana

# Validar sintaxis de smb.conf y recargar servicio
testparm
sudo systemctl reload smbd
```

---

## 3. Compartición Nativa Linux/UNIX: NFS

**NFS** (*Network File System*, puerto **2049/TCP**) permite montar directorios remotos de otro servidor Linux como si fueran locales.

```text
# /etc/exports en el servidor NFS
/srv/datos_nfs   192.168.20.0/24(rw,sync,no_subtree_check)
```

```bash
# En el servidor: aplicar cambios y comprobar exportaciones
sudo exportfs -ra
sudo exportfs -v

# En el cliente: montar manualmente (o añadir a /etc/fstab para montaje automático)
sudo mount -t nfs 192.168.20.10:/srv/datos_nfs /mnt/datos
```

---

## 4. Cuotas de Disco (`quota`)

Permiten fijar límites de almacenamiento (**bloques/tamaño**) y de cantidad de archivos (**inodos**) con dos umbrales:

- **Límite blando (*soft limit*):** el usuario puede superarlo temporalmente durante el **período de gracia** (por defecto 7 días).
- **Límite duro (*hard limit*):** tope estricto que el sistema nunca deja sobrepasar.

```bash
# Flujo clásico en sistemas ext4 (con usrquota,grpquota en /etc/fstab)
sudo quotacheck -cum /home
sudo quotaon -v /home
sudo edquota -u ana
sudo repquota -a
```

---

## 📝 Chuleta Rápida de Examen

| Servicio | Puerto(s) | Archivo / Comando clave |
| :--- | :---: | :--- |
| **OpenLDAP** | `389/TCP` (`636` LDAPS) | `ldapsearch`, `ldapadd`, formato **LDIF** |
| **Samba (SMB)** | `445/TCP` | `/etc/samba/smb.conf`, `smbpasswd -a`, `testparm` |
| **NFS** | `2049/TCP` | `/etc/exports`, `exportfs -ra`, `mount -t nfs` |

---

## ❓ Test de Autoevaluación

??? question "¿Qué diferencia hay entre el límite *soft* y el límite *hard* en las cuotas de disco de Linux?"
    **Respuesta**: El límite ***soft*** (blando) avisa al usuario pero le permite seguir escribiendo temporalmente hasta que expire el **período de gracia**; el límite ***hard*** (duro) es infranqueable y bloquea inmediatamente cualquier escritura adicional.

??? question "Un usuario Linux `ana` no puede conectarse a una carpeta compartida Samba aunque ya existe en `/etc/passwd`. ¿Qué paso falta?"
    **Respuesta**: Darle de alta su contraseña específica en la base de datos de Samba ejecutando `sudo smbpasswd -a ana`, ya que Samba no lee directamente `/etc/shadow`.

??? question "¿Qué comando comprueba si la sintaxis de `/etc/samba/smb.conf` es correcta antes de reiniciar Samba?"
    **Respuesta**: **`testparm`**.
