---
title: Comandos esenciales y flujo de trabajo
description: "Ciclo de vida de los archivos en Git: inicialización, área de preparación (staging), commits e historial."
tags:
  - git
  - comandos
  - basico
sidebar:
  order: 2
---

## 1. Ciclo de vida de los cambios

El flujo de trabajo local en Git atraviesa tres estados principales antes de enviarse a un servidor remoto:

```mermaid
flowchart LR
  A[Directorio de trabajo] -->|git add| B[Staging Area]
  B -->|git commit| C[Repositorio Local]
```

---

## 2. Comandos fundamentales

| Comando | Función técnica | Notas operativas |
| :--- | :--- | :--- |
| `git init` | Inicializa un nuevo repositorio Git en la carpeta actual. | Crea el directorio oculto `.git`. |
| `git branch -m main` | Renombra la rama actual a `main`. | Útil si `git init` creó `master` por defecto. |
| `git status` | Muestra el estado actual del repositorio, rama activa y archivos modificados. | Indica qué archivos están en *staging* y cuáles sin seguimiento. |
| `git add <archivo>` | Añade un archivo específico al área de preparación (*staging*). | Prepara el cambio para el próximo commit. |
| `git add .` | Añade todos los archivos nuevos y modificados al área de preparación. | Respeta las exclusiones definidas en `.gitignore`. |
| `git rm --cached <archivo>` | Retira un archivo del área de preparación (*staging*) sin borrarlo del disco. | Lo devuelve al estado sin seguimiento (*untracked*). |
| `git commit -m "mensaje"` | Registra los cambios preparados como una nueva versión en el historial. | El mensaje debe describir de forma clara la acción realizada. |
| `git log` | Muestra la bitácora cronológica de todos los commits del repositorio. | Incluye hash del commit, autor, fecha y mensaje. |

