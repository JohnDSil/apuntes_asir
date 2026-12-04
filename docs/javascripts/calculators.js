(function () {
  function intToIp(num) {
    return [
      (num >>> 24) & 255,
      (num >>> 16) & 255,
      (num >>> 8) & 255,
      num & 255
    ].join(".");
  }

  function ipToInt(ip) {
    const parts = ip.trim().split(".");
    if (parts.length !== 4) return null;
    let res = 0;
    for (const p of parts) {
      if (!/^\d+$/.test(p)) return null;
      const n = Number(p);
      if (n < 0 || n > 255) return null;
      res = (res << 8) | n;
    }
    return res >>> 0;
  }

  function isPrivateIp(num) {
    const a = (num >>> 24) & 255;
    const b = (num >>> 16) & 255;
    if (a === 10) return "Privada (RFC 1918 Clase A)";
    if (a === 172 && b >= 16 && b <= 31) return "Privada (RFC 1918 Clase B)";
    if (a === 192 && b === 168) return "Privada (RFC 1918 Clase C)";
    if (a === 127) return "Loopback";
    return "Pública";
  }

  function initIpCalc() {
    const btn = document.getElementById("calc-ip-btn");
    const inp = document.getElementById("calc-ip-input");
    const out = document.getElementById("calc-ip-out");
    if (!btn || !inp || !out) return;

    function run() {
      const val = inp.value.trim();
      const [ipStr, cidrStr] = val.split("/");
      const ipNum = ipToInt(ipStr || "");
      const cidr = Number(cidrStr);
      if (ipNum === null || !Number.isInteger(cidr) || cidr < 0 || cidr > 32) {
        out.innerHTML = `<span style="color:#ef4444;">Formato inválido. Ejemplo: <code>192.168.10.130/26</code></span>`;
        return;
      }

      const mask = cidr === 0 ? 0 : (0xffffffff << (32 - cidr)) >>> 0;
      const net = (ipNum & mask) >>> 0;
      const bcast = (net | (~mask >>> 0)) >>> 0;
      const hostBits = 32 - cidr;
      const hosts = cidr >= 31 ? (cidr === 32 ? 1 : 2) : Math.pow(2, hostBits) - 2;
      const first = cidr >= 31 ? net : (net + 1) >>> 0;
      const last = cidr >= 31 ? bcast : (bcast - 1) >>> 0;

      out.innerHTML = `
        <table>
          <tr><th>Dirección de Red</th><td><code>${intToIp(net)}/${cidr}</code></td></tr>
          <tr><th>Máscara Decimal</th><td><code>${intToIp(mask)}</code></td></tr>
          <tr><th>Primer Host Útil</th><td><code>${intToIp(first)}</code></td></tr>
          <tr><th>Último Host Útil</th><td><code>${intToIp(last)}</code></td></tr>
          <tr><th>Broadcast</th><td><code>${intToIp(bcast)}</code></td></tr>
          <tr><th>Hosts Útiles</th><td><strong>${hosts.toLocaleString("es-ES")}</strong></td></tr>
          <tr><th>Ámbito</th><td>${isPrivateIp(net)}</td></tr>
        </table>
      `;
    }

    btn.addEventListener("click", run);
    run();
  }

  function initSaiCalc() {
    const btn = document.getElementById("calc-sai-btn");
    const wEl = document.getElementById("calc-sai-w");
    const fpEl = document.getElementById("calc-sai-fp");
    const out = document.getElementById("calc-sai-out");
    if (!btn || !wEl || !fpEl || !out) return;

    function run() {
      const w = parseFloat(wEl.value);
      const fp = parseFloat(fpEl.value);
      if (!(w > 0) || !(fp > 0 && fp <= 1)) {
        out.innerHTML = `<span style="color:#ef4444;">Introduce vatios &gt; 0 y un factor de potencia entre 0.1 y 1.0.</span>`;
        return;
      }
      const wMargin = w * 1.25;
      const va = wMargin / fp;
      const models = [600, 800, 1000, 1500, 2000, 3000, 5000, 6000, 10000];
      const rec = models.find((m) => m >= va) || Math.ceil(va / 1000) * 1000;

      out.innerHTML = `
        <table>
          <tr><th>Potencia real total</th><td>${w.toFixed(1)} W</td></tr>
          <tr><th>Potencia con margen (+25%)</th><td><strong>${wMargin.toFixed(1)} W</strong></td></tr>
          <tr><th>Potencia aparente mínima (VA)</th><td><strong>${va.toFixed(2)} VA</strong></td></tr>
          <tr><th>SAI comercial recomendado</th><td><strong>${rec} VA</strong> (que entregue &ge; ${Math.ceil(wMargin)} W)</td></tr>
        </table>
      `;
    }

    btn.addEventListener("click", run);
    run();
  }

  function initRaidCalc() {
    const btn = document.getElementById("calc-raid-btn");
    const lvlEl = document.getElementById("calc-raid-lvl");
    const nEl = document.getElementById("calc-raid-n");
    const sEl = document.getElementById("calc-raid-s");
    const out = document.getElementById("calc-raid-out");
    if (!btn || !lvlEl || !nEl || !sEl || !out) return;

    function run() {
      const lvl = lvlEl.value;
      const n = parseInt(nEl.value, 10);
      const s = parseFloat(sEl.value);
      if (!(n >= 2) || !(s > 0)) {
        out.innerHTML = `<span style="color:#ef4444;">Introduce al menos 2 discos y una capacidad &gt; 0 TB.</span>`;
        return;
      }

      let useful = 0;
      let tol = "";
      let err = "";

      if (lvl === "0") {
        useful = n * s;
        tol = "0 discos (si falla uno, se pierde todo)";
      } else if (lvl === "1") {
        useful = s;
        tol = `${n - 1} disco(s)`;
      } else if (lvl === "5") {
        if (n < 3) err = "RAID 5 requiere un mínimo de 3 discos.";
        useful = (n - 1) * s;
        tol = "1 disco";
      } else if (lvl === "6") {
        if (n < 4) err = "RAID 6 requiere un mínimo de 4 discos.";
        useful = (n - 2) * s;
        tol = "Hasta 2 discos simultáneos";
      } else if (lvl === "10") {
        if (n < 4 || n % 2 !== 0) err = "RAID 10 requiere un número par de discos (mínimo 4).";
        useful = (n * s) / 2;
        tol = "1 disco por cada sub-array en espejo";
      }

      if (err) {
        out.innerHTML = `<span style="color:#ef4444;">${err}</span>`;
        return;
      }

      const raw = n * s;
      const eff = ((useful / raw) * 100).toFixed(0);
      out.innerHTML = `
        <table>
          <tr><th>Capacidad bruta total</th><td>${raw.toFixed(1)} TB (${n} &times; ${s} TB)</td></tr>
          <tr><th>Capacidad útil resultante</th><td><strong>${useful.toFixed(1)} TB</strong> (${eff}% aprovechamiento)</td></tr>
          <tr><th>Tolerancia a fallos</th><td><strong>${tol}</strong></td></tr>
        </table>
      `;
    }

    btn.addEventListener("click", run);
    run();
  }

  function initVlsmCalc() {
    const btn = document.getElementById("calc-vlsm-btn");
    const netEl = document.getElementById("calc-vlsm-net");
    const hostsEl = document.getElementById("calc-vlsm-hosts");
    const out = document.getElementById("calc-vlsm-out");
    if (!btn || !netEl || !hostsEl || !out) return;

    function run() {
      const [ipStr, cidrStr] = netEl.value.trim().split("/");
      const baseIp = ipToInt(ipStr || "");
      const baseCidr = Number(cidrStr);
      if (baseIp === null || !Number.isInteger(baseCidr) || baseCidr < 8 || baseCidr > 30) {
        out.innerHTML = `<span style="color:#ef4444;">Red base inválida. Ejemplo: <code>172.16.0.0/24</code></span>`;
        return;
      }

      const reqs = hostsEl.value
        .split(",")
        .map((x) => parseInt(x.trim(), 10))
        .filter((x) => !Number.isNaN(x) && x > 0);

      if (reqs.length === 0) {
        out.innerHTML = `<span style="color:#ef4444;">Introduce al menos un número de hosts válido separado por comas (ej. <code>100, 28, 2</code>).</span>`;
        return;
      }

      const baseMask = (0xffffffff << (32 - baseCidr)) >>> 0;
      const baseStart = (baseIp & baseMask) >>> 0;
      const baseEnd = (baseStart | (~baseMask >>> 0)) >>> 0;

      const sorted = reqs
        .map((h, i) => ({ label: `Subred ${i + 1}`, hosts: h }))
        .sort((a, b) => b.hosts - a.hosts);

      let cursor = baseStart;
      const rows = [];

      for (const item of sorted) {
        let hostBits = 2;
        while (Math.pow(2, hostBits) - 2 < item.hosts && hostBits <= 24) {
          hostBits++;
        }
        const prefix = 32 - hostBits;
        const blockSize = Math.pow(2, hostBits);
        const mask = (0xffffffff << hostBits) >>> 0;

        if (cursor + blockSize - 1 > baseEnd) {
          out.innerHTML = `<span style="color:#ef4444;">Las subredes solicitadas superan la capacidad de <code>${intToIp(baseStart)}/${baseCidr}</code>.</span>`;
          return;
        }

        const net = cursor >>> 0;
        const bcast = (net + blockSize - 1) >>> 0;
        const first = (net + 1) >>> 0;
        const last = (bcast - 1) >>> 0;

        rows.push(`
          <tr>
            <td><strong>${item.label}</strong></td>
            <td>${item.hosts}</td>
            <td><code>/${prefix}</code> (${intToIp(mask)})</td>
            <td><code>${intToIp(net)}/${prefix}</code></td>
            <td><code>${intToIp(first)} – ${intToIp(last)}</code></td>
            <td><code>${intToIp(bcast)}</code></td>
          </tr>
        `);
        cursor = (bcast + 1) >>> 0;
      }

      out.innerHTML = `
        <table>
          <thead>
            <tr>
              <th>Subred</th>
              <th>Hosts</th>
              <th>Prefijo / Máscara</th>
              <th>Red</th>
              <th>Rango útil</th>
              <th>Broadcast</th>
            </tr>
          </thead>
          <tbody>${rows.join("")}</tbody>
        </table>
      `;
    }

    btn.addEventListener("click", run);
    run();
  }

  function init() {
    initIpCalc();
    initVlsmCalc();
    initSaiCalc();
    initRaidCalc();
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(init);
  } else {
    document.addEventListener("DOMContentLoaded", init);
  }
})();
