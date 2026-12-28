---
title: GitHub Projects (Kanban), Labels y Flujo Multi-Repo
description: "Gestión visual con tableros Kanban, cierre automático de Issues, etiquetas estandarizadas, Draft PRs y proyectos multi-repositorio."
tags:
 - github
 - colaboracion 
sidebar:
  order: 2
---

## 1. Arquitectura de elementos en GitHub

| Elemento | Alcance y función técnica |
| :--- | :--- |
| **Issue** | Tarea o incidencia vinculada a un repositorio específico. Posee una numeración única y correlativa (`#1`, `#2`, `#3`...) compartida con los PRs. |
| **Pull Request (PR)** | Propuesta de integración de código. Puede cerrar uno o varios Issues automáticamente al fusionarse en la rama principal. |
| **Draft PR** | Borrador de Pull Request marcado como *"trabajo en progreso"*. Permite recibir feedback temprano en el tablero Kanban **bloqueando el botón de Merge** hasta que se marque como *Ready for review*. |
| **GitHub Project** | Tablero visual (*Board* / *Table*) a nivel de cuenta u organización. Puede agrupar Issues y PRs de **múltiples repositorios** sin alterar su ubicación original. |
| **Label** | Etiqueta de clasificación definida **por repositorio** (debe replicarse manualmente si se trabaja con repositorios separados). |
| **Workflow** | Regla de automatización interna del Project (ej. mover una tarjeta a *Done* cuando se cierra el Issue asociado). |

---

## 2. Vinculación y cierre automático de Issues

Para garantizar que un Issue se cierre automáticamente al aprobarse un Pull Request, se deben aplicar ambos métodos de vinculación:

1. **Mediante palabra clave en la descripción del PR** *(no en comentarios posteriores)*:
   ```markdown
   Closes #23
   ```
   *(Si el PR resuelve múltiples tareas acumuladas, listarlas separadas por coma: `Closes #23, Closes #24`).*
2. **Mediante el panel lateral derecho:** En la sección **Development → ⚙️**, seleccionar el Issue correspondiente y confirmar que aparezca el mensaje *"Successfully merging this pull request may close these issues"*.

:::caution[Comportamiento con ramas intermedias (Staging)]
El cierre automático de Issues **únicamente se dispara cuando el PR se fusiona contra la rama por defecto (`main`)**. Si el equipo utiliza una rama intermedia de pruebas (ej. `dev` o `staging`), el PR se cerrará al hacer merge allí, pero el Issue permanecerá abierto hasta que `staging` llegue finalmente a `main`.
:::

---

## 3. Estructura de columnas y flujo del tablero Kanban

| Columna (*Status*) | Significado operativo | Tipo de transición |
| :--- | :--- | :--- |
| **Pendientes (*To Do*)** | Tarea creada y sin responsable asignado. | Automático al importar al Project. |
| **En progreso (*In Progress*)** | Tarea asignada y en desarrollo activo. | Manual (al asignarse el Issue). |
| **En revisión (*In Review*)** | Existe un PR o *Draft PR* abierto esperando validación. | Manual (al abrir el PR). |
| **Probado en Staging** *(Opcional)* | PR fusionado en rama de pruebas, pendiente de pasar a `main`. | Manual. |
| **Hecho (*Done*)** | Issue y PR cerrados definitivamente en `main`. | **Automático** (vía *Workflow*). |

### Activar el Workflow de cierre automático
1. Dentro del Project, abrir **Workflows** (ícono de rayo ⚡ en la esquina superior derecha).
2. Activar la regla **Item closed** y configurar:
   `When an item is closed: Issue, Pull request → Set value: Done`.
3. *(Opcional)* Para quitar límites numéricos por columna, pulsar `...` en la cabecera de la columna → **Set limit** y dejar el campo vacío.

---

## 4. Estandarización de Labels y proyectos multi-repo

### Set base de etiquetas (*Labels*)
Se crean desde **Repo → Issues → Labels → New label**. Evitar etiquetas duplicadas para un mismo concepto:

| Label | Color sugerido | Propósito |
| :--- | :--- | :--- |
| `backend` | `#1d76db` | Tareas correspondientes al repositorio de servidor / API. |
| `frontend` | `#0e8a16` | Tareas correspondientes a la interfaz de usuario. |
| `cross-repo` | `#5319e7` | Tarea con dependencia directa entre ambos repositorios. |
| `nueva-funcionalidad` | `#a2eeef` | Desarrollo de características desde cero. |
| `refactor-mejora` | `#fbca04` | Optimización o ajuste sobre código existente. |
| `bug` | `#d73a4a` | Corrección de errores o fallos detectados. |

### Dependencias entre repositorios (*Cross-Repo*)
Cuando una funcionalidad abarca Frontend y Backend en repositorios separados, se crean **dos Issues independientes** (uno en cada repo) enlazados mediante referencia cruzada y la etiqueta `cross-repo`:

```markdown
<!-- En el Issue del repositorio Frontend (#25) -->
Depende de: usuario/repo-backend#24
Labels: frontend, nueva-funcionalidad, cross-repo
```

### Tablero unificado y vistas filtradas
1. **Crear Project global:** Desde el perfil de GitHub → **Projects → New project → Board**. Importar los Issues de ambos repositorios mediante **+ Add item → Add item from repository**.
2. **Crear vistas filtradas (*Views*):** Pulsar **+ New view** (formato *Board*) y aplicar filtros en la barra superior (`label:backend`, `label:frontend`, `label:cross-repo`). Todas las vistas comparten los mismos datos; mover una tarjeta de columna en una vista actualiza el tablero general.
