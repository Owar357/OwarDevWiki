---
title: Documentación Markdown, Portadas de Perfil, Wikis y Gist
description: "Diagramas Mermaid en Markdown, creación de portada de perfil en GitHub, documentación con Wikis y fragmentos con Gist."
tags:
 - github
 - basico
sidebar:
  order: 1
---

## 1. Documentación avanzada con Markdown y Mermaid

Además de la sintaxis básica de formato (encabezados, tablas, bloques de código), GitHub renderiza de forma nativa **diagramas Mermaid** dentro de cualquier archivo `.md` sin requerir extensiones externas.

### Ejemplo de diagrama de flujo de ramas (`gitGraph`)
````markdown
```mermaid
gitGraph
    commit
    branch develop
    checkout develop
    commit
    branch feature
    checkout feature
    commit
    checkout develop
    merge feature
    checkout main
    merge develop
    commit
```
````

* **Herramientas de apoyo:**
  * [Markdown Guide Cheat Sheet](https://markdownguide.org): Referencia rápida de sintaxis estándar.
  * [Mermaid Live Editor](https://mermaid.live): Editor visual interactivo para diseñar y depurar diagramas antes de pegarlos en el repositorio.
  * **VS Code:** La extensión *Markdown Preview Mermaid Support* permite previsualizar los diagramas localmente.

---

## 2. Portada de perfil en GitHub (`README.md` especial)

GitHub permite mostrar una tarjeta de presentación pública en la parte superior del perfil mediante un repositorio especial.

### Cómo activarla
1. Crear un **nuevo repositorio público** cuyo nombre sea **exactamente igual al nombre de usuario** (ej. `Owar357/Owar357`).
2. Inicializarlo con un archivo **`README.md`** en la raíz y editar su contenido.

### Generadores y recursos visuales recomendados
* **Banners dinámicos:** [Capsule Render](https://github.com/kyechan99/capsule-render) — Genera encabezados y pies de página SVG con ondas, degradados y texto personalizado vía parámetros URL.
* **Texto mecanografiado:** [Readme Typing SVG](https://demolab.com) — Crea animaciones de texto dinámico para presentar roles o tecnologías.
* **Insignias (*Badges*):** [Shields.io](https://shields.io) — Etiquetas estáticas o dinámicas para enlazar redes sociales, licencias o estado de compilación.
* **Íconos de tecnologías:** [Skill Icons](https://skillicons.dev) y [Simple Icons](https://simpleicons.org) — Íconos vectoriales limpios para listar el stack tecnológico.

---

## 3. GitHub Wikis (Documentación estructurada)

La pestaña **Wiki** dentro de un repositorio ofrece un espacio dedicado para documentación extensa (arquitectura, manuales de instalación, guías de contribución) separado del código fuente.

* **Página principal (`Home`):** Funciona como portada e índice de navegación hacia las demás páginas internas de la wiki.
* **Barra lateral personalizada (`_Sidebar`):** Crear una página titulada exactamente **`_Sidebar`** permite definir un menú de navegación fijo visible en todas las secciones de la wiki.
* **Clonación independiente:** Cada wiki posee su propia URL de Git (`https://github.com`), lo que permite clonarla y editarla localmente en VS Code sin descargar todo el repositorio principal.

---

## 4. GitHub Gist (Fragmentos de código compartibles)

**GitHub Gist** (`https://github.com`) permite almacenar y compartir fragmentos de código, scripts de configuración o notas rápidas sin necesidad de crear un repositorio completo.

* **Tipos de Gist:**
  * **Públicos:** Indexables y visibles para toda la comunidad.
  * **Secretos (*Secret*):** No aparecen en búsquedas públicas, pero cualquier usuario que posea la URL directa puede visualizarlos.
* **Control de versiones integrado:** Cada Gist funciona como un repositorio Git ligero; conserva historial de revisiones, admite comentarios y puede clonarse o incrustarse (*embed*) en blogs y documentación.
