---
tags:
  - Examen
  - Redes
  - Seguridad (SAD)
  - RAID
---

# 🧮 Calculadoras Interactivas ASIR

Herramientas rápidas para comprobar ejercicios de **Subnetting IPv4**, **dimensionado de SAI**, **capacidad útil en matrices RAID** y **permisos Linux (`chmod` y `umask`)**.

---

## 1. Calculadora de Subredes IPv4 (CIDR)

<div class="calc-box">
  <div class="calc-row">
    <label for="calc-ip-input"><strong>IP / Prefijo CIDR:</strong></label>
    <input id="calc-ip-input" class="quiz-select" type="text" value="192.168.10.130/26" placeholder="Ej: 172.16.45.130/26">
    <button id="calc-ip-btn" type="button" class="study-btn">Calcular Subred</button>
  </div>
  <div id="calc-ip-out" class="calc-output"></div>
</div>

---

## 2. Calculadora VLSM Automática (Múltiples Subredes)

Introduce la red base y los hosts necesarios separados por comas; se ordenarán automáticamente de mayor a menor para evitar solapamientos.

<div class="calc-box">
  <div class="calc-row">
    <label for="calc-vlsm-net"><strong>Red base:</strong></label>
    <input id="calc-vlsm-net" class="quiz-select" type="text" value="172.16.0.0/24" style="width:165px;">
    <label for="calc-vlsm-hosts"><strong>Hosts por subred:</strong></label>
    <input id="calc-vlsm-hosts" class="quiz-select" type="text" value="100, 28, 2" style="width:170px;">
    <button id="calc-vlsm-btn" type="button" class="study-btn">Calcular VLSM</button>
  </div>
  <div id="calc-vlsm-out" class="calc-output"></div>
</div>

---

## 3. Dimensionado de SAI (Vatios → Volt-Amperios)

Aplica automáticamente el margen de seguridad del **25%** ($\times 1,25$) y divide por el factor de potencia ($\text{FP}$).

<div class="calc-box">
  <div class="calc-row">
    <label for="calc-sai-w"><strong>Vatios totales (W):</strong></label>
    <input id="calc-sai-w" class="quiz-select" type="number" step="10" value="850" style="width:110px;">
    <label for="calc-sai-fp"><strong>Factor de Potencia (FP):</strong></label>
    <input id="calc-sai-fp" class="quiz-select" type="number" step="0.05" min="0.1" max="1" value="0.85" style="width:95px;">
    <button id="calc-sai-btn" type="button" class="study-btn">Calcular SAI</button>
  </div>
  <div id="calc-sai-out" class="calc-output"></div>
</div>

---

## 4. Calculadora de Capacidad Útil y Tolerancia RAID

<div class="calc-box">
  <div class="calc-row">
    <label for="calc-raid-lvl"><strong>Nivel:</strong></label>
    <select id="calc-raid-lvl" class="quiz-select">
      <option value="0">RAID 0 (Striping)</option>
      <option value="1">RAID 1 (Mirroring)</option>
      <option value="5" selected>RAID 5 (Paridad simple)</option>
      <option value="6">RAID 6 (Doble paridad)</option>
      <option value="10">RAID 10 (1+0)</option>
    </select>
    <label for="calc-raid-n"><strong>Discos (N):</strong></label>
    <input id="calc-raid-n" class="quiz-select" type="number" min="2" max="64" value="4" style="width:85px;">
    <label for="calc-raid-s"><strong>Tamaño/disco (TB):</strong></label>
    <input id="calc-raid-s" class="quiz-select" type="number" step="0.5" min="0.5" value="4" style="width:95px;">
    <button id="calc-raid-btn" type="button" class="study-btn">Calcular RAID</button>
  </div>
  <div id="calc-raid-out" class="calc-output"></div>
</div>

---

## 5. Calculadora de Permisos Linux (`chmod` y `umask`)

<div class="calc-box">
  <div id="calc-chmod-root"></div>
</div>
