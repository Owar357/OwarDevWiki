---
title: Automatización con GitHub Actions
description: "Fundamentos de CI/CD con GitHub Actions, sintaxis YAML, programación cron y actualización automática del README de perfil."
tags:
 - github
 - despliegue
sidebar:
  order: 2
---

## 1. Arquitectura de GitHub Actions

**GitHub Actions** es la plataforma nativa de integración y despliegue continuo (**CI/CD**) que permite automatizar tareas directamente dentro de un repositorio mediante archivos YAML alojados en `.github/workflows/`.

| Componente | Función técnica |
| :--- | :--- |
| **Workflow** | Proceso automatizado completo definido en un archivo `.yml` dentro de `.github/workflows/`. |
| **Event (`on`)** | Disparador que inicia el flujo (ej. `push`, `pull_request`, `issues`, programación `schedule` o ejecución manual `workflow_dispatch`). |
| **Job** | Conjunto de pasos que se ejecutan en una misma máquina virtual (*runner*, como `ubuntu-latest`). |
| **Step / Action** | Tarea individual dentro de un job; puede ser un comando de consola (`run`) o una acción reutilizable del Marketplace (`uses`). |
| **Secrets (`secrets.*`)** | Variables cifradas para credenciales sensibles. `GITHUB_TOKEN` se genera automáticamente en cada ejecución. |

---

## 2. Caso práctico: Actualizar el README de perfil automáticamente

Este flujo consulta periódicamente la actividad reciente de la cuenta y la inyecta dentro del archivo `README.md` del repositorio de perfil (`usuario/usuario`).

### Paso 1: Insertar los marcadores en `README.md`
Añadir las etiquetas de comentario exactas (sin espacios adicionales) en el lugar donde se renderizará la lista:

```markdown
## Actividad Reciente
<!--RECENT_ACTIVITY:start-->
<!--RECENT_ACTIVITY:end-->
```

### Paso 2: Crear el workflow en `.github/workflows/update-readme.yml`

```yaml
name: Actualizar README

on:
  schedule:
    - cron: "0 */12 * * *"   # Ejecución automática cada 12 horas
  workflow_dispatch:           # Habilita ejecución manual desde la pestaña Actions

permissions:
  contents: write              # Permiso necesario para que la Action haga commit en el repo

jobs:
  update:
    runs-on: ubuntu-latest
    steps:
      - name: Descargar repositorio
        uses: actions/checkout@v4

      - name: Inyectar actividad reciente
        uses: Readme-Workflows/recent-activity@main
        env:
          GITHUB_TOKEN: \${{ secrets.GITHUB_TOKEN }}
```

### Paso 3: Primera ejecución y depuración
1. Subir el archivo `.yml` a la rama `main`.
2. Acceder a la pestaña **Actions** del repositorio, seleccionar el workflow **Actualizar README** y pulsar **Run workflow** para validar la primera ejecución.
3. Si ocurre un fallo, el paso afectado se marca en rojo mostrando el log detallado (la causa más habitual es una alteración en las etiquetas `<!--RECENT_ACTIVITY:start-->` o falta de permisos de escritura).

---

## 3. Referencia rápida de expresiones Cron

Las tareas programadas (`schedule`) utilizan la sintaxis estándar de Cron en horario UTC (`minuto hora día-mes mes día-semana`):

| Expresión Cron | Frecuencia de ejecución |
| :--- | :--- |
| `"0 */6 * * *"` | Cada 6 horas. |
| `"0 */12 * * *"` | Cada 12 horas. |
| `"0 0 * * *"` | Una vez al día a medianoche (00:00 UTC). |
| `"0 0 * * 1"` | Todos los lunes a medianoche. |
