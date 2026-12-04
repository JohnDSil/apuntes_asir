---
tags:
  - 1º Curso
  - Hardware
  - RAID
---

# Fundamentos de Hardware (FH)

<span class="badge badge-theory">Base de 1º ASIR</span>
<span class="badge badge-key">Arquitectura &amp; Almacenamiento</span>

Arquitectura de computadores (von Neumann), componentes internos, jerarquía de memoria, buses, fuentes de alimentación, firmware BIOS/UEFI y almacenamiento RAID.

---

## 🎯 Objetivos de Estudio

- [x] Comprender los bloques de la arquitectura **von Neumann** y el ciclo de instrucción.
- [x] Ordenar la **jerarquía de memoria** según velocidad, capacidad y coste.
- [x] Diferenciar tecnologías de almacenamiento (**HDD, SSD SATA, SSD NVMe**) y los niveles **RAID** básicos.
- [x] Identificar funciones de **BIOS/UEFI**, **POST** y dimensionado básico de fuentes de alimentación.

---

## 1. Arquitectura von Neumann y Jerarquía de Memoria

```mermaid
flowchart LR
    CPU["CPU (UC + ALU + Registros)"] <-->|Bus de datos, direcciones y control| RAM["Memoria Principal (RAM)"]
    CPU <--> IO["Controladores E/S (Disco, Red, GPU)"]
```

La **jerarquía de memoria** equilibra velocidad y coste (de más rápida/cara/pequeña a más lenta/barata/grande):

1. **Registros de la CPU** (dentro del procesador).
2. **Caché L1 / L2 / L3** (SRAM integrada, muy rápida).
3. **Memoria Principal (RAM - DRAM)** (volátil; tipos DDR4/DDR5, ECC en servidores).
4. **Almacenamiento Secundario** (no volátil: NVMe PCIe > SSD SATA > HDD mecánico).

!!! note "Memoria ECC en servidores"
    La memoria **ECC** (*Error-Correcting Code*) detecta y corrige errores de bit simples en tiempo real, evitando cuelgues silenciosos o corrupción de datos en servidores y sistemas de virtualización.

---

## 2. Almacenamiento y Niveles de RAID

| Soporte | Interfaz / Bus | Velocidad secuencial típica | Uso recomendado |
| :--- | :--- | :--- | :--- |
| **HDD (Mecánico)** | SATA III (6 Gbps) | ~100–180 MB/s | Almacenamiento masivo económico y backups |
| **SSD SATA** | SATA III (6 Gbps) | ~500–550 MB/s | Equipos de oficina y mejora básica de servidores |
| **SSD NVMe (M.2 / U.2)** | PCIe (x4 Gen3/Gen4) | ~3.000–7.000 MB/s | Sistemas operativos, máquinas virtuales y BBDD |

- **Niveles de RAID:**
    - **RAID 0:** Striping (sin tolerancia a fallos, máxima velocidad; suma la capacidad de todos los discos).
    - **RAID 1:** Mirroring (espejo, requiere al menos 2 discos; soporta el fallo de $N-1$ discos, capacidad útil igual a 1 disco).
    - **RAID 5:** Paridad distribuida (mínimo 3 discos, soporta el fallo de 1 disco, capacidad útil $(N - 1) \times S$).
    - **RAID 6:** Doble paridad distribuida (mínimo 4 discos, soporta el fallo de hasta 2 discos, capacidad útil $(N - 2) \times S$).
    - **RAID 10:** Combinación de RAID 1 + RAID 0 (franjas de espejos; mínimo 4 discos, soporta 1 fallo por cada espejo, 50% de capacidad útil).

---

## 3. Firmware (BIOS/UEFI) y Alimentación

- **POST (*Power-On Self-Test*):** Comprobación inicial de hardware al encender el equipo (CPU, RAM, GPU); si falla emite códigos de pitidos o LEDs en placa.
- **BIOS vs UEFI:** UEFI sustituye a la BIOS clásica ofreciendo interfaz gráfica/ratón, soporte nativo de discos **GPT > 2 TB**, arranque más rápido y **Secure Boot** (verifica firma de cargadores de arranque).
- **Fuentes de alimentación (PSU):** Convierte corriente alterna (AC) en continua regulada (+12V, +5V, +3,3V). La certificación **80 PLUS** (Bronze, Gold, Platinum) mide la eficiencia energética y reduce el calor disipado.

---

## 📝 Chuleta Rápida de Examen

| Concepto | Clave rápida |
| :--- | :--- |
| **¿Qué componente ejecuta operaciones lógicas y aritméticas?** | La **ALU** (*Arithmetic Logic Unit*) dentro de la CPU. |
| **¿Qué aporta UEFI respecto a BIOS tradicional?** | Arranque en discos **GPT (> 2 TB)**, **Secure Boot** y soporte de 64 bits. |
| **¿Qué nivel RAID ofrece tolerancia a 1 fallo con mínimo 3 discos?** | **RAID 5** (paridad distribuida). |

---

## ❓ Test de Autoevaluación

??? question "¿Por qué un SSD M.2 NVMe es mucho más rápido que un SSD M.2 SATA aunque usen el mismo conector físico?"
    **Respuesta**: Porque el SSD **NVMe** se comunica directamente a través de carriles **PCI Express (PCIe)** con protocolo diseñado para memoria flash en paralelo, mientras que el SSD SATA sigue limitado por el bus SATA III (máximo teórico de 6 Gbps, ~550 MB/s reales).

??? question "¿Qué ocurre en un RAID 0 de dos discos de 1 TB si falla uno de ellos?"
    **Respuesta**: Se pierde **toda la información del volumen**, porque RAID 0 divide los bloques entre ambos discos sin redundancia ni paridad.
