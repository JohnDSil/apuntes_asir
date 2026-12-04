---
tags:
  - 1º Curso
  - Redes
  - Subnetting
---

# Planificación y Administración de Redes (PAR)

<span class="badge badge-theory">Base de 1º ASIR</span>
<span class="badge badge-exam">Subnetting &amp; Switching</span>

Conceptos esenciales de redes locales: modelos OSI y TCP/IP, direccionamiento IPv4, cálculo de subredes (FLSM/VLSM), VLANs y configuración básica de routers y switches.

---

## 🎯 Objetivos de Estudio

- [x] Relacionar las capas del modelo **OSI** y **TCP/IP** con sus protocolos y dispositivos.
- [x] Diferenciar las clases IPv4 históricas de los rangos privados **RFC 1918**.
- [x] Calcular subredes, máscaras CIDR, direcciones de red, broadcast y rangos útiles (incluido **VLSM**).
- [x] Comprender la segmentación con **VLANs** (puertos `access` vs `trunk` 802.1Q) y el enrutamiento básico.

---

## 1. Modelo OSI vs. TCP/IP

| Capa OSI | Capa TCP/IP | PDU (Unidad de datos) | Protocolos / Dispositivos típicos |
| :--- | :--- | :--- | :--- |
| 7. Aplicación / 6. Presentación / 5. Sesión | **Aplicación** | Datos | HTTP/HTTPS, DNS, DHCP, SSH, FTP, SMTP |
| 4. Transporte | **Transporte** | Segmento (TCP) / Datagrama (UDP) | TCP (fiable, orientado a conexión), UDP (rápido, sin conexión) |
| 3. Red | **Internet** | Paquete | IPv4, IPv6, ICMP (`ping`, `traceroute`), **Router** |
| 2. Enlace de datos | **Acceso a la red** | Trama (*Frame*) | Ethernet, MAC, **Switch** (802.1Q VLANs) |
| 1. Física | **Acceso a la red** | Bits | Cable UTP Cat6, fibra óptica, conectores RJ-45 |

---

## 2. Direccionamiento IPv4 y Subnetting

- **Rangos de direcciones privadas (RFC 1918):**
    - Clase A: `10.0.0.0/8` (`10.0.0.0 – 10.255.255.255`, 1 red de clase A `/8`).
    - Clase B: `172.16.0.0/12` (`172.16.0.0 – 172.31.255.255`, 16 redes de clase B `/16`).
    - Clase C: `192.168.0.0/16` (`192.168.0.0 – 192.168.255.255`, 256 redes de clase C `/24`).
- **Fórmulas de cálculo:**
    - Número de subredes: $2^n$ (donde $n$ = bits prestados de host).
    - Número de hosts útiles: $2^h - 2$ (donde $h$ = bits de host, restando Red y Broadcast).

### Tabla rápida de prefijos CIDR frecuentes

| Prefijo | Máscara decimal | Salto en el último octeto activo | Hosts útiles ($2^h - 2$) |
| :---: | :--- | :---: | :---: |
| `/24` | `255.255.255.0` | 1 (4.º octeto completo) | 254 |
| `/25` | `255.255.255.128` | 128 | 126 |
| `/26` | `255.255.255.192` | 64 | 62 |
| `/27` | `255.255.255.224` | 32 | 30 |
| `/28` | `255.255.255.240` | 16 | 14 |
| `/29` | `255.255.255.248` | 8 | 6 |
| `/30` | `255.255.255.252` | 4 | 2 *(enlaces punto a punto)* |

### Ejemplo resuelto de VLSM

Dada la red `192.168.10.0/24`, necesitamos:
1. **LAN Taller** (50 hosts) $\rightarrow$ requiere $2^6 - 2 = 62 \ge 50 \rightarrow$ prefijo **`/26`** (`255.255.255.192`, salto 64):
    - Red: `192.168.10.0/26` | Rango útil: `.1 – .62` | Broadcast: `.63`
2. **LAN Oficinas** (25 hosts) $\rightarrow$ requiere $2^5 - 2 = 30 \ge 25 \rightarrow$ prefijo **`/27`** (`255.255.255.224`, salto 32):
    - Red: `192.168.10.64/27` | Rango útil: `.65 – .94` | Broadcast: `.95`
3. **Enlace Router–Firewall** (2 hosts) $\rightarrow$ requiere $2^2 - 2 = 2 \rightarrow$ prefijo **`/30`** (`255.255.255.252`, salto 4):
    - Red: `192.168.10.96/30` | Rango útil: `.97 – .98` | Broadcast: `.99`

!!! tip "Regla de oro en VLSM"
    Ordena siempre las subredes de **mayor a menor necesidad de hosts** antes de empezar a repartir direcciones; así evitas solapamientos y desperdicio de espacio.

---

## 3. Switching, VLANs y Configuración Cisco IOS

```mermaid
flowchart LR
    PC1["PC Admin (VLAN 10)"] -->|Access VLAN 10| SW1["Switch 1"]
    PC2["PC Taller (VLAN 20)"] -->|Access VLAN 20| SW1
    SW1 -->|"Trunk IEEE 802.1Q (etiqueta VLAN 10 y 20)"| SW2["Switch 2 / Router-on-a-Stick"]
```

```text
! Configuración básica de interfaz en Router Cisco
Router> enable
Router# configure terminal
Router(config)# interface gigabitEthernet 0/0
Router(config-if)# ip address 192.168.1.1 255.255.255.0
Router(config-if)# no shutdown
Router(config-if)# exit

! Crear VLAN 10 y asignarla a un puerto de acceso en Switch Cisco
Switch(config)# vlan 10
Switch(config-vlan)# name ADMINISTRACION
Switch(config-vlan)# exit
Switch(config)# interface fastEthernet 0/1
Switch(config-if)# switchport mode access
Switch(config-if)# switchport access vlan 10
```

---

## 📝 Chuleta Rápida de Examen

| Pregunta | Respuesta inmediata |
| :--- | :--- |
| **¿Qué protocolo traduce IP a MAC en LAN?** | **ARP** (*Address Resolution Protocol*). |
| **¿Qué protocolo usa el comando `ping`?** | **ICMP** (capa 3 / Internet). |
| **¿Qué estándar etiqueta las tramas de varias VLANs en un enlace trunk?** | **IEEE 802.1Q** (inserta una etiqueta de 4 bytes en la trama Ethernet). |

---

## ❓ Test de Autoevaluación

??? question "¿Cuál es la dirección de red, rango útil y broadcast de la IP `172.16.45.130/26`?"
    **Respuesta**: Con `/26` (`255.255.255.192`) los bloques en el 4.º octeto van de 64 en 64 (`0, 64, 128, 192`). Como `130` cae en el bloque `128–191`: **Red:** `172.16.45.128`, **Rango útil:** `172.16.45.129 – 172.16.45.190`, **Broadcast:** `172.16.45.191`.

??? question "¿Para qué sirve el prefijo `/30` en enlaces entre routers?"
    **Respuesta**: Proporciona exactamente **2 direcciones de host útiles** ($2^2 - 2 = 2$), ideal para enlaces punto a punto entre dos routers sin malgastar direcciones IP.

??? question "¿En qué se diferencia un puerto `access` de un puerto `trunk` en un switch?"
    **Respuesta**: Un puerto **`access`** pertenece a una única VLAN (para equipos finales como PCs o impresoras) y envía tramas sin etiqueta; un puerto **`trunk`** transporta múltiples VLANs simultáneamente etiquetando las tramas con **802.1Q** (para unir switches o conectar con un router/firewall).
