---
title: Fork, Estrellas, Organizaciones y Releases
description: "Gestión de copias independientes (Fork), marcadores, organizaciones de equipo y versionado semántico en Releases."
tags:
 - github
 - colaboración
sidebar:
  order: 2
---

## 1. Fork y Estrellas (*Stars*)

### Fork (Copia independiente)
Un **Fork** crea una réplica exacta de un repositorio externo dentro de la cuenta propia, permitiendo experimentar o desarrollar cambios sin alterar el proyecto original.

* **Diferencia frente a `git clone`:** Clonar descarga el código localmente, pero mantiene el origen apuntando al repositorio ajeno (sin permisos de escritura). Hacer **Fork** crea un repositorio propio en la nube sobre el cual sí se puede hacer `push` y posteriormente enviar un *Pull Request* al proyecto original.
* **Sincronización:** Los cambios futuros en el repositorio original no se reflejan automáticamente en el fork; requieren sincronización manual (*Sync fork*).

### Estrellas (*Stars*)
Funcionan como un sistema de marcadores o favoritos para guardar repositorios de referencia, medir popularidad y seguir su evolución desde el apartado **Your stars** del perfil.

---

## 2. Organizaciones en GitHub

Una **Organización** es una cuenta compartida de nivel superior que agrupa repositorios, equipos y permisos bajo una misma identidad corporativa o académica.

### Cuándo utilizarla
* Equipos con múltiples repositorios relacionados (ej. repositorio de Frontend + repositorio de Backend).
* Proyectos a largo plazo que requieren control granular de permisos por roles (*Read*, *Write*, *Admin*).

### Características clave
* **Perfil público de la organización:** Se personaliza creando un repositorio especial llamado `.github` con un archivo `profile/README.md` en su interior.
* **Automatizaciones compartidas:** Permite definir flujos de *GitHub Actions* transversales para todos los repositorios de la organización.
* **Abandonar una organización:** Si concluye la participación en un equipo, se debe salir desde *Settings → Organizations → Leave*.

---

## 3. GitHub Releases y Versionado Semántico

Un **Release** empaqueta y publica una versión estable del software en un punto específico del historial, permitiendo adjuntar compilados, ejecutables o notas de cambios (*changelog*).

### Versionado Semántico (`MAJOR.MINOR.PATCH`)

| Segmento | Cuándo se incrementa | Ejemplo |
| :--- | :--- | :--- |
| **`MAJOR`** | Cambios incompatibles con versiones anteriores (ruptura de API). | `v1.0.0` → `v2.0.0` |
| **`MINOR`** | Nuevas funcionalidades compatibles hacia atrás. | `v1.0.0` → `v1.1.0` |
| **`PATCH`** | Corrección de errores (*bugs*) sin alterar funcionalidades. | `v1.0.0` → `v1.0.1` |

* **Etapa inicial (`v0.x.x`):** Indica fase de desarrollo activo donde la estructura aún puede cambiar. Al alcanzar `v1.0.0` se declara la primera versión estable.
* **Sufijos Pre-release:** Se utilizan antes de una versión final (`v1.0.0-alpha`, `v1.0.0-beta`, `v1.0.0-rc.1`).

:::tip[Buenas prácticas para Releases]
Crear los releases siempre desde la rama principal (`main`), utilizar etiquetas estandarizadas con prefijo `v` (`v1.0.0`) y documentar detalladamente qué se añadió o corrigió en cada entrega.
:::
