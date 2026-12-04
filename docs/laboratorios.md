---
tags:
  - Docker
  - SQL
  - Web (IAW)
  - DevOps
---

# 🐳 Laboratorios Prácticos Descargables (Docker Compose)

Descarga estos ficheros listos para usar en tu máquina Linux/Windows con Docker y practica en menos de 1 minuto sin instalar servicios directamente en tu sistema operativo.

---

## 1. Stack Web PHP 8.3 + MariaDB 11 + phpMyAdmin (IAW)

Ideal para practicar formularios HTML, conexiones seguras con **PDO** y consultas SQL desde interfaz gráfica.

- <a href="../labs/lab-lamp-docker.yaml" download="compose.yaml">⬇️ <strong>Descargar <code>compose.yaml</code> (LAMP Docker)</strong></a>

```bash
mkdir -p lab-iaw/www && cd lab-iaw
# Coloca el archivo descargado como compose.yaml y crea un index.php en ./www
docker compose up -d
# Web PHP: http://localhost:8080 | phpMyAdmin: http://localhost:8081 (host: db)
```

---

## 2. Servidor Oracle Database 21c XE (ASGBD)

Entorno limpio para practicar `CREATE TABLE`, restricciones, `JOINs`, `ALTER USER ... QUOTA` y bloques **PL/SQL**.

- <a href="../labs/lab-oracle-xe.yaml" download="compose.yaml">⬇️ <strong>Descargar <code>compose.yaml</code> (Oracle 21c XE)</strong></a>

```bash
mkdir lab-oracle && cd lab-oracle
docker compose up -d
# Esperar ~1 minuto al arranque inicial y conectar por SQL*Plus o SQL Developer:
# Host: localhost | Puerto: 1521 | Service: XEPDB1 | Usuario: alumno
```

---

## 3. Stack de Monitorización Prometheus + Grafana (DevOps)

Levanta el entorno de recolección de métricas y paneles de visualización en segundos.

- <a href="../labs/lab-monitoring-prometheus.yaml" download="compose.yaml">⬇️ <strong>Descargar <code>compose.yaml</code> (Prometheus + Grafana)</strong></a>

```bash
mkdir lab-devops && cd lab-devops
docker compose up -d
# Prometheus: http://localhost:9090 | Grafana: http://localhost:3000 (admin / GrafanaPassword#2026)
```
