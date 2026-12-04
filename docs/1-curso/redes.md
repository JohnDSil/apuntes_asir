# Planificación y Administración de Redes (PAR)

Conceptos esenciales de redes locales, direccionamiento IP, conmutación y enrutamiento.

---

## 🌐 Direccionamiento IPv4 y Subnetting

- **Rangos de direcciones privadas (RFC 1918):**
    - Clase A: `10.0.0.0/8` (`10.0.0.0 – 10.255.255.255`, 1 red de clase A `/8`).
    - Clase B: `172.16.0.0/12` (`172.16.0.0 – 172.31.255.255`, 16 redes de clase B `/16`).
    - Clase C: `192.168.0.0/16` (`192.168.0.0 – 192.168.255.255`, 256 redes de clase C `/24`).
- **Fórmulas de cálculo:**
    - Número de subredes: $2^n$ (donde $n$ = bits prestados de host).
    - Número de hosts útiles: $2^h - 2$ (donde $h$ = bits de host, restando Red y Broadcast).

---

## 🖧 Configuración en Cisco Packet Tracer

```text
Router> enable
Router# configure terminal
Router(config)# interface gigabitEthernet 0/0
Router(config-if)# ip address 192.168.1.1 255.255.255.0
Router(config-if)# no shutdown
Router(config-if)# exit
```
