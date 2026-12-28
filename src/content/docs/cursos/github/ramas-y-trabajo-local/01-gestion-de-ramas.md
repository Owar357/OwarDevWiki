---
title: Gestión de ramas y estrategias de fusión
description: "Creación, navegación y eliminación de ramas, diferencias entre merge y rebase, y configuración de git pull."
tags:
 - git
 - colaboración
sidebar:
  order: 1
---

## 1. Ciclo de vida de una rama local

Las ramas permiten aislar el desarrollo de nuevas funcionalidades o correcciones sin alterar la rama principal (`main`). Una vez cumplido su propósito, se integran y se eliminan.

| Comando | Función | Notas operativas |
| :--- | :--- | :--- |
| `git branch` | Lista las ramas locales e indica con `*` la rama activa. | Añadir `-a` para ver también ramas remotas. |
| `git switch -c <rama>` | Crea una rama nueva y cambia a ella inmediatamente. | Equivalente moderno de `git checkout -b <rama>`. |
| `git switch <rama>` | Cambia de la rama actual a otra existente. | Equivalente moderno de `git checkout <rama>`. |
| `git merge <rama>` | Fusiona los cambios de `<rama>` dentro de la rama activa. | Se ejecuta estando posicionado en la rama receptora (ej. `main`). |
| `git branch -d <rama>` | Elimina una rama local ya fusionada. | Usar `-D` (mayúscula) para forzar el borrado sin fusionar. |

---

## 2. `git merge` vs `git rebase` (¿Cómo se unen los cambios?)

Existen dos formas principales de integrar el trabajo de una rama (`feature`) con la rama principal (`main`):

### Opción A: `git merge` (Historial real con bifurcaciones)
Une ambas ramas creando un **nuevo commit de fusión (`M`)**. Conserva la historia exacta de cuándo se creó la rama y cuándo se unió.

```mermaid
gitGraph
  commit id: "A"
  commit id: "B"
  commit id: "C"
  branch feature
  checkout feature
  commit id: "D"
  commit id: "E"
  checkout main
  merge feature id: "M"
```

### Opción B: `git rebase` (Historial lineal y limpio)
Toma los commits de la rama secundaria (`D`, `E`) y los **reaplica uno por uno encima** del último commit de `main` (`C`), generando nuevos hashes (`D'`, `E'`). Elimina las bifurcaciones del gráfico.

```mermaid
gitGraph
  commit id: "A"
  commit id: "B"
  commit id: "C"
  branch feature
  checkout feature
  commit id: "D'"
  commit id: "E'"
```


### Comparativa rápida

| Característica | `git merge` | `git rebase` |
| :--- | :--- | :--- |
| **Forma del historial** | Con bifurcaciones (muestra el contexto real). | Completamente lineal. |
| **Commit adicional** | Sí, genera un commit de unión (`M`). | No genera commit de unión. |
| **Reescritura de historial** | No altera commits previos. | **Sí**, cambia los hashes de los commits reubicados. |
| **Seguridad en equipo** | **Alta** (recomendada en ramas compartidas). | **Peligrosa en público** (usar solo en ramas locales propias). |

:::danger[Regla de oro del Rebase]
**Nunca se debe ejecutar `git rebase` sobre ramas compartidas** con otros desarrolladores (como `main` o `develop`), ya que reescribe la historia pública y desincroniza los repositorios del resto del equipo.
:::

---

## 3. Rebase interactivo (Limpiar commits antes de publicar)

Permite editar, reordenar o agrupar commits locales antes de subirlos a un *Pull Request*:

```bash
git rebase -i HEAD~3   # Abre el editor interactivo para los últimos 3 commits
```

* **`pick`:** Mantiene el commit tal como está.
* **`reword`:** Conserva los cambios pero permite editar el mensaje del commit.
* **`squash`:** Fusiona ese commit dentro del commit inmediatamente anterior (ideal para unir varios commits pequeños de "corrección" en uno solo limpio).
* **`drop`:** Elimina el commit por completo.

---

## 4. Estrategias al ejecutar `git pull`

Cuando existen cambios nuevos en el servidor remoto (`origin/main`) y también commits locales sin subir, Git requiere saber cómo combinarlos:

| Configuración global | Comportamiento al hacer `git pull` | Cuándo elegirla |
| :--- | :--- | :--- |
| `git config --global pull.rebase false` | **Merge:** Descarga los cambios y crea un commit de unión automático. | **Estándar recomendado en equipo.** Respeta el historial de todos. |
| `git config --global pull.rebase true` | **Rebase:** Descarga los cambios remotos y coloca los commits locales al final de la línea. | Útil cuando se trabaja solo o en una rama personal. |
| `git config --global pull.ff only` | **Fast-Forward:** Avanza el puntero solo si no hay commits locales divergentes; si los hay, aborta sin tocar nada. | Ideal para inspeccionar cambios antes de decidir cómo unirlos. |
