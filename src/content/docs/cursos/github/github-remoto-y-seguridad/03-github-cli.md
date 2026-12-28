---
title: GitHub CLI (gh)
description: "Instalación, autenticación y referencia rápida de comandos para gestionar GitHub desde la terminal."
tags:
 - github
 - comandos
sidebar:
  order: 3
---

## 1. ¿Qué es GitHub CLI (`gh`)?

Es la herramienta oficial de línea de comandos de GitHub. Mientras **`git`** gestiona el control de versiones local y universal (compatible con GitLab o Bitbucket), **`gh`** administra recursos propios de GitHub (repositorios, *Issues*, *Pull Requests* y *Actions*) directamente desde la terminal.

---

## 2. Instalación y autenticación

1. Descargar el instalador oficial desde [https://github.com](https://github.com) (MSI en Windows, `brew install gh` en macOS o gestor de paquetes en Linux).
2. 
3. Verificar instalación e iniciar sesión:
   ```bash
   gh --version
   gh auth login
   ```

### Flujo recomendado

```mermaid
flowchart LR
  A[GitHub.com] --> B[HTTPS] --> C[Yes] --> D[Login with a web browser]
```

---

## 3. Referencia rápida de comandos

:::note[Contexto de ejecución]
Si el comando se ejecuta dentro de la carpeta local de un repositorio clonado, `gh` detecta el repositorio automáticamente. Si se ejecuta desde cualquier otro directorio, añadir `-R usuario/repositorio`.
:::

### Autenticación y ayuda
```bash
gh auth status                        # Verifica la cuenta y permisos activos
gh auth logout                        # [!code warning] Cierra la sesión en la terminal
gh help <comando>                     # Muestra la ayuda detallada de un subcomando
```

### Repositorios
```bash
gh repo list                          # Lista todos los repositorios de la cuenta
gh repo create nombre --public --add-readme --clone
gh repo clone usuario/repositorio     # Clona un repositorio
gh repo view --web                    # Abre el repositorio actual en el navegador
```

### Issues y Pull Requests
```bash
gh issue list                         # Lista los issues abiertos del repositorio
gh issue create                       # Inicia el asistente para crear un issue
gh issue close <numero>               # Cierra un issue por su identificador

gh pr list                            # Lista los Pull Requests abiertos
gh pr create                          # Inicia el asistente para crear un PR
gh pr checkout <numero>               # Descarga y cambia localmente a la rama del PR
gh pr merge <numero>                  # [!code warning] Fusiona un Pull Request aprobado
```

### GitHub Actions
```bash
gh workflow list                      # Lista los flujos de trabajo configurados
gh workflow run <archivo.yml>         # Dispara manualmente un workflow
gh run list                           # Muestra el historial de ejecuciones recientes
```
