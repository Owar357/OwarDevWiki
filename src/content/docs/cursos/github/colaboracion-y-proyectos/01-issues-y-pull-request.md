---
title: Issues, Pull Requests y Plantillas
description: "Gestión de incidencias con Issues, ciclo completo de Pull Requests y estandarización mediante plantillas en .github."
tags:
 - github
 - colaboracion
sidebar:
  order: 1
---

## 1. Gestión de Issues

Un **Issue** es un registro dentro de un repositorio utilizado para reportar errores (*bugs*), solicitar nuevas funcionalidades o documentar tareas pendientes.

* **Metadatos clave:** Permite asignar responsables (*Assignees*), clasificar mediante etiquetas (`bug`, `enhancement`, `documentation`), establecer hitos (*Milestones*) y debatir soluciones mediante comentarios.
* **Cierre automático:** Al incluir palabras clave como `Closes #12` o `Fixes #12` en la descripción de un Pull Request, GitHub cierra automáticamente el Issue correspondiente al aprobarse la fusión.

---

## 2. Ciclo de vida de un Pull Request (PR)

Un **Pull Request** es una solicitud formal para revisar e integrar los cambios de una rama secundaria hacia una rama base (como `main` o `develop`).

### Flujo estándar de trabajo
1. **Crear rama local y desarrollar:**
   ```bash
   git switch -c feature/nueva-funcion
   ```
2. **Publicar la rama en el repositorio remoto:**
   ```bash
   git add .
   git commit -m "feat: implementa nueva funcionalidad"
   git push -u origin feature/nueva-funcion
   ```
3. **Abrir el PR en GitHub:**
   * Acceder a la pestaña **Pull requests → New pull request**.
   * Definir la rama **base** (destino, ej. `main`) y la rama **compare** (origen, ej. `feature/nueva-funcion`).
   * Documentar los cambios realizados y solicitar revisión (*Reviewers*) antes de fusionar (*Merge*).
4. **Limpieza posterior a la fusión:**
   Tras completar el merge y eliminar la rama en GitHub, limpiar la copia y referencias locales:
   ```bash
   git switch main
   git pull
   git branch -d feature/nueva-funcion    # Elimina la rama local fusionada
   git fetch -p                           # Limpia referencias remotas obsoletas (prune)
   ```

---

## 3. Plantillas estandarizadas (`.github/`)

Permiten estructurar la información que aportan los colaboradores al crear Issues o Pull Requests, evitando descripciones incompletas.

### Estructura de directorios
```text
raiz-del-proyecto/
└── .github/
    ├── pull_request_template.md
    └── ISSUE_TEMPLATE/
        ├── bug_report.md
        ├── feature_request.md
        └── documentation.md
```

### Plantillas de Issues (`.github/ISSUE_TEMPLATE/`)

#### Reporte de errores (`bug_report.md`)
```markdown
---
name: Bug report
about: Reportar un fallo o comportamiento inesperado
title: "[BUG] Descripción breve"
labels: bug
assignees: ''
---

**Descripción del error**
Explicación clara y concisa del problema.

**Pasos para reproducir**
1. Ir a '...'
2. Hacer clic en '...'
3. Observar el error

**Comportamiento esperado**
Qué debería ocurrir en condiciones normales.

**Entorno**
- Sistema operativo: [ej. Windows, Linux]
- Navegador / Runtime: [ej. Chrome, PHP 8.3]
```

#### Solicitud de funcionalidad (`feature_request.md`)
```markdown
---
name: Feature request
about: Proponer una mejora o nueva característica
title: "[FEATURE] Descripción breve"
labels: enhancement
assignees: ''
---

**Problema o necesidad**
Contexto de por qué se requiere esta mejora.

**Solución propuesta**
Descripción clara del comportamiento deseado.
```

---

### Plantilla de Pull Request (`.github/pull_request_template.md`)
Se carga automáticamente en el cuadro de descripción cada vez que se abre un nuevo PR:

```markdown
## Descripción
<!-- Resumen breve de qué resuelve este Pull Request y referencia al Issue (ej. Closes #10). -->

## Cambios realizados
- [ ] Cambio 1
- [ ] Cambio 2

## Pruebas realizadas
<!-- Especificar cómo se verificó el funcionamiento (pruebas unitarias, Postman, entorno local). -->

## Checklist antes de solicitar revisión
- [ ] El código respeta las convenciones de estilo del proyecto.
- [ ] Se realizaron pruebas locales sin errores.
- [ ] No existen credenciales expuestas ni código residual comentado.
```
