---
title: Configuración inicial, VS Code y .gitignore
description: Configuración global de Git, extensiones esenciales en VS Code, visibilidad de repositorios y uso de .gitignore.
tags:
  - git
  - basico
sidebar:
  order: 1
---

## 1. Configuración inicial de Git

Antes de iniciar un repositorio local, es necesario definir la identidad del autor y la rama principal por defecto:

| Comando | Función |
| :--- | :--- |
| `git config --global user.name "OwarDev"` | Establece el nombre de usuario que aparecerá en el historial de commits. |
| `git config --global user.email "correo@ejemplo.com"` | Establece el correo asociado a los commits (debe coincidir con el de GitHub). |
| `git config --global init.defaultBranch main` | Configura `main` como rama inicial por defecto al crear repositorios. |
| `git config --list` | Muestra todas las configuraciones globales y locales activas. |
| `git --help` | Despliega la ayuda general y los comandos principales de Git. |

---

## 2. Extensiones recomendadas en VS Code

Para gestionar el control de versiones de forma visual sin depender exclusivamente de la terminal:

* **Git Graph:** Añade un botón (*View Git Graph*) en el panel de **Source Control** (`Ctrl + Shift + G`) para visualizar el árbol de ramas, fusiones y commits de manera gráfica.
* **GitLens:** Extiende las capacidades nativas de Git en VS Code. Su función principal es **Git Blame**, que muestra en cada línea de código quién realizó el último cambio, cuándo y en qué commit.
* **GitHub Pull Requests and Issues:** Permite listar, revisar, aprobar y fusionar *Pull Requests*, así como crear o asignarse *Issues* directamente desde el editor sin abrir el navegador.
* **Git History:** Facilita la inspección rápida del historial de un archivo específico o la comparación visual entre dos versiones pasadas.

---

## 3. Repositorios privados y `.gitignore`

### Visibilidad del repositorio
* **Repositorio Público:** Visible para cualquier usuario en internet; ideal para portafolios y proyectos open source.
* **Repositorio Privado:** Restringe el acceso exclusivamente al propietario y colaboradores autorizados; obligatorio para proyectos comerciales o con lógica privada.

:::caution[Cambio de visibilidad]
Para pasar un repositorio existente de público a privado: **Settings → General → Danger Zone → Change visibility → Make private**. Al hacerlo, las estrellas (*Stars*) y observadores (*Watchers*) acumulados se reinician a cero.
:::

### Archivo `.gitignore`
Es un archivo de texto plano ubicado en la raíz del proyecto que indica a Git qué archivos o carpetas deben excluirse del seguimiento (dependencias, compilados y credenciales sensibles).

``gitignore
# Dependencias y compilados (Node / .NET / PHP)
node_modules/
vendor/
/bin
/obj

# Variables de entorno y credenciales
.env
appsettings.json
``

* **Generador automático:** Para crear plantillas completas según el lenguaje o framework (Laravel, .NET, Astro, Windows/macOS), se puede utilizar [gitignore.io (Toptal)](https://www.toptal.com/developers/gitignore) o seleccionarla al crear el repositorio en GitHub.
