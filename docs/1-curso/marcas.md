---
tags:
  - 1º Curso
  - Web
  - XML
---

# Lenguajes de Marcas y Sistemas de Gestión de Información (LMSGI)

<span class="badge badge-theory">Base de 1º ASIR</span>
<span class="badge badge-practice">HTML5, CSS3, XML &amp; XPath</span>

Estructuración de documentos web con HTML5 y CSS3, intercambio de datos con XML/JSON, validación mediante DTD y XSD, y consultas con XPath.

---

## 🎯 Objetivos de Estudio

- [x] Utilizar etiquetas semánticas de **HTML5** y selectores/reglas de **CSS3**.
- [x] Escribir documentos **XML bien formados** y distinguirlos de documentos **válidos** (DTD / XSD).
- [x] Formular consultas **XPath** para extraer nodos y atributos de un árbol XML.
- [x] Comprender el formato **JSON** como alternativa ligera a XML en APIs modernas.

---

## 1. HTML5 Semántico y CSS3

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Panel ASIR</title>
</head>
<body>
    <header><h1>Infraestructura</h1></header>
    <nav><a href="#estado">Estado</a></nav>
    <main>
        <section id="estado">
            <article><h2>Servidor Web</h2><p>Operativo</p></article>
        </section>
    </main>
    <footer><p>2º ASIR</p></footer>
</body>
</html>
```

- **Modelo de caja CSS (*Box Model*):** De dentro hacia fuera: `content` $\rightarrow$ `padding` $\rightarrow$ `border` $\rightarrow$ `margin`. Con `box-sizing: border-box;` el ancho (`width`) incluye relleno y borde.

---

## 2. XML, Validación (DTD / XSD) y XPath

```xml
<?xml version="1.0" encoding="UTF-8"?>
<instituto>
    <ciclo nombre="ASIR">
        <modulo horas="160">Implantación de Aplicaciones Web</modulo>
        <modulo horas="140">Servicios de Red e Internet</modulo>
    </ciclo>
</instituto>
```

### Bien formado vs. Válido

- **XML bien formado:** Cumple la sintaxis básica (una única etiqueta raíz, etiquetas de apertura y cierre emparejadas, atributos entrecomillados, sensible a mayúsculas/minúsculas).
- **XML válido:** Además de estar bien formado, cumple las reglas de estructura y tipos definidas en un esquema **DTD** o **XML Schema (XSD)**.

### Consultas XPath

- `/instituto/ciclo[@nombre='ASIR']/modulo`: Selecciona todos los elementos `<modulo>` dentro del ciclo ASIR.
- `//modulo[@horas > 150]/text()`: Devuelve el texto de los módulos con más de 150 horas (`Implantación de Aplicaciones Web`).
- `count(//modulo)`: Devuelve el número total de nodos `<modulo>` (`2`).

---

## 3. XML vs. JSON

| Criterio | XML | JSON |
| :--- | :--- | :--- |
| **Sintaxis** | Etiquetas de apertura/cierre (`<nombre>ASIR</nombre>`) | Pares clave-valor (`"nombre": "ASIR"`) |
| **Validación estándar** | DTD y XML Schema (XSD) | JSON Schema |
| **Uso principal** | Factura electrónica, configuración heredada, SOAP | APIs REST modernas, Docker/configs, JavaScript |

---

## 📝 Chuleta Rápida de Examen

| Concepto | Clave rápida |
| :--- | :--- |
| **¿Qué diferencia hay entre XML bien formado y válido?** | Bien formado = sintaxis correcta; Válido = además cumple un **DTD** o **XSD**. |
| **¿En XPath cómo se selecciona un atributo?** | Con `@` (ej. `@nombre`, `@horas`). |
| **¿Qué ventaja tiene XSD frente a DTD?** | Usa sintaxis XML y permite definir **tipos de datos** (`xs:integer`, `xs:date`, rangos). |

---

## ❓ Test de Autoevaluación

??? question "Sobre el XML del ejemplo, ¿qué devolvería la expresión XPath `//modulo[2]/@horas`?"
    **Respuesta**: El valor del atributo `horas` del segundo elemento `<modulo>`, es decir, **`140`**.

??? question "¿Por qué un documento XML con dos elementos raíz al mismo nivel no es válido ni siquiera para un parser básico?"
    **Respuesta**: Porque incumple la regla fundamental de **XML bien formado**: todo documento XML debe tener exactamente **un único elemento raíz** que envuelva al resto.
