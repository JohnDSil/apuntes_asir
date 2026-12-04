---
tags:
  - 1º Curso
  - Bases de Datos
  - SQL
---

# Gestión de Bases de Datos (GBD)

<span class="badge badge-theory">Base de 1º ASIR</span>
<span class="badge badge-practice">Modelado E/R &amp; SQL</span>

Diseño conceptual (Entidad-Relación), paso al modelo relacional, normalización (1FN a 3FN) y fundamentos de SQL (DDL y DML).

---

## 🎯 Objetivos de Estudio

- [x] Construir diagramas **Entidad-Relación (E/R)** identificando entidades, atributos y cardinalidades (`1:1`, `1:N`, `N:M`).
- [x] Transformar un modelo E/R a tablas relacionales aplicando claves primarias (`PK`) y foráneas (`FK`).
- [x] Aplicar las formas normales (**1FN, 2FN y 3FN**) para eliminar redundancias y anomalías.
- [x] Crear tablas con restricciones en **DDL** y consultar/modificar datos con **DML**.

---

## 1. Del Modelo Conceptual (E/R) al Modelo Relacional

```mermaid
flowchart LR
    ER["1. Diseño Conceptual<br/>(Diagrama E/R)"] --> REL["2. Diseño Lógico<br/>(Tablas, PK, FK, Normalización)"]
    REL --> DDL["3. Diseño Físico<br/>(CREATE TABLE en MySQL / Oracle)"]
```

### Reglas de transformación E/R → Tablas

| Cardinalidad | Cómo se transforma a tablas |
| :---: | :--- |
| **`1:1`** | La clave primaria de una entidad pasa como clave foránea a la otra (o se fusionan si la participación es total en ambos lados). |
| **`1:N`** | La clave primaria del lado **`1`** se propaga como clave foránea (`FK`) al lado **`N`**. |
| **`N:M`** | Se crea una **nueva tabla intermedia** cuya clave primaria suele estar formada por las claves primarias de ambas entidades (más los atributos propios de la relación). |

---

## 2. Normalización (1FN, 2FN y 3FN)

1. **1FN (Primera Forma Normal):** Todos los atributos deben ser **atómicos** (sin grupos repetitivos ni listas de valores en una misma celda) y debe existir una clave primaria.
2. **2FN (Segunda Forma Normal):** Debe cumplir 1FN y cada columna no clave debe depender **de toda la clave primaria completa** (elimina dependencias parciales en claves compuestas).
3. **3FN (Tercera Forma Normal):** Debe cumplir 2FN y ninguna columna no clave puede depender de otra columna no clave (elimina **dependencias transitivas**; por ejemplo, guardar `nombre_departamento` dentro de `empleados` cuando ya existe `id_dept`).

---

## 3. Lenguaje SQL (DDL y DML)

### DDL (Definición de tablas) y DML (Consulta con JOIN)

```sql
-- DDL: Creación de tablas con clave primaria y clave foránea
CREATE TABLE departamentos (
    id_dept INT PRIMARY KEY AUTO_INCREMENT,
    nombre  VARCHAR(50) NOT NULL
);

CREATE TABLE empleados (
    id_emp  INT PRIMARY KEY AUTO_INCREMENT,
    nombre  VARCHAR(50) NOT NULL,
    salario DECIMAL(10,2),
    id_dept INT,
    FOREIGN KEY (id_dept) REFERENCES departamentos(id_dept)
);

-- DML: Inserción de datos
INSERT INTO departamentos (nombre) VALUES ('Sistemas'), ('Desarrollo');
INSERT INTO empleados (nombre, salario, id_dept) VALUES ('Lucía', 2100.00, 1);

-- Consulta con JOIN
SELECT e.nombre, e.salario, d.nombre AS departamento
FROM empleados e
INNER JOIN departamentos d ON e.id_dept = d.id_dept
WHERE e.salario > 1800
ORDER BY e.salario DESC;
```

---

## 📝 Chuleta Rápida de Examen

| Concepto | Clave rápida |
| :--- | :--- |
| **¿Dónde va la FK en una relación `1:N`?** | Siempre en la tabla del lado **`N`** (muchos). |
| **¿Qué genera una relación `N:M`?** | Una **tabla nueva** con ambas claves primarias como FK (y normalmente PK compuesta). |
| **¿Qué elimina la 3FN?** | Las dependencias transitivas entre atributos no clave. |

---

## ❓ Test de Autoevaluación

??? question "En una tienda online, un `PEDIDO` puede contener muchos `PRODUCTOS` y un `PRODUCTO` puede aparecer en muchos `PEDIDOS` (guardando además la `cantidad` comprada). ¿Cómo se modela en relacional?"
    **Respuesta**: Es una relación **`N:M`**, por lo que requiere crear una tabla intermedia (por ejemplo `LINEAS_PEDIDO`) con las claves foráneas `id_pedido` e `id_producto` formando la clave primaria compuesta y el atributo `cantidad`.

??? question "Una tabla `ALUMNOS(id_alumno, nombre, cod_postal, localidad)` guarda el código postal y la localidad en cada fila. ¿Qué forma normal incumple?"
    **Respuesta**: Incumple la **3FN (Tercera Forma Normal)**, ya que `localidad` depende funcionalmente de `cod_postal` (un atributo no clave) y no directamente de `id_alumno` (dependencia transitiva).
