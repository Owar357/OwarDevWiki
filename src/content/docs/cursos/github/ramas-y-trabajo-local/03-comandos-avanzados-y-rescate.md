---
title: Comandos avanzados, rescate y Git Hooks
description: "Guía de supervivencia y productividad con git stash, cherry-pick, reflog, bisect, clean, blame, alias avanzados y Git Hooks."
tags:
 - git
 - comandos
sidebar:
  order: 3
---

## 1. Almacenamiento temporal (`git stash`)

Permite guardar cambios sin confirmar (*uncommitted*) en una pila temporal para cambiar de rama o limpiar el área de trabajo sin perder el avance.

| Comando | Acción técnica |
| :--- | :--- |
| `git stash` | Guarda los cambios rastreados actuales y limpia el directorio de trabajo. |
| `git stash list` | Lista todos los estados guardados en la pila (`stash@{0}`, `stash@{1}`...). |
| `git stash pop` | Restaura el último stash guardado y lo elimina de la pila. |
| `git stash apply` | Restaura el último stash conservándolo en la pila para reutilizarlo. |
| `git stash drop` | Elimina el último stash sin aplicarlo. |
| `git stash clear` | Elimina todos los stashes almacenados de forma permanente. |

---

## 2. Selección quirúrgica y búsqueda de errores

### `git cherry-pick` (Traer commits puntuales)
Copia uno o varios commits específicos desde otra rama hacia la rama actual sin fusionar la rama completa:

```bash
git cherry-pick <hash>              # Aplica un commit específico
git cherry-pick <hash1> <hash2>     # Aplica múltiples commits en secuencia
git cherry-pick --no-commit <hash>  # Trae los cambios al staging sin crear commit
git cherry-pick --abort             # Cancela la operación si surgen conflictos
```

### `git bisect` (Búsqueda binaria de bugs)
Localiza exactamente qué commit introdujo un fallo dividiendo el historial a la mitad:

```bash
git bisect start                    # Inicia el asistente de búsqueda
git bisect bad                      # Marca el commit actual como defectuoso
git bisect good <hash-estable>      # Indica un commit antiguo donde todo funcionaba
# Git irá saltando al punto medio; responder "git bisect good" o "git bisect bad" hasta hallar el culpable
git bisect reset                    # Finaliza la búsqueda y regresa a la rama original
```

### Auditoría y análisis (`git blame` y `git log`)
```bash
git blame <archivo>                 # Muestra autor, fecha y hash de cada línea del archivo
git blame -L 10,25 <archivo>        # Limita la auditoría a las líneas 10–25
git log -p <archivo>                # Muestra el historial de cambios línea por línea de un archivo
git log --grep="palabra"            # Busca commits cuyo mensaje contenga un término
git shortlog -sn                    # Ranking de autores ordenado por cantidad de commits
```

---

## 3. Recuperación y limpieza (`reflog` y `clean`)

:::danger[Precaución con operaciones destructivas]
Antes de ejecutar `git clean -f` o `git reset --hard`, verificar siempre qué archivos se verán afectados mediante `git clean -n` o revisar el historial de `HEAD` con `git reflog`.
:::

| Comando | Propósito |
| :--- | :--- |
| `git reflog` | Muestra el registro histórico local de todos los movimientos de `HEAD` (permite recuperar commits tras un `reset --hard`). |
| `git checkout <hash-reflog>` | Restaura el estado del repositorio a un punto recuperado desde `reflog`. |
| `git clean -n` | **Simulación (*dry-run*):** lista los archivos sin rastrear (*untracked*) que serían eliminados. |
| `git clean -fd` | Elimina de forma permanente archivos y directorios sin rastrear. |
| `git restore <archivo>` | Descarta modificaciones locales en un archivo rastreado antes del `add`. |
| `git restore --staged <archivo>` | Retira un archivo del área de *staging* conservando sus modificaciones. |

---

## 4. Alias globales de productividad

Git permite ejecutar comandos compuestos de shell anteponiendo `!` en la definición del alias:

```bash
# Atajo para status y árbol gráfico
git config --global alias.st "status"
git config --global alias.lg "log --graph --oneline --all --decorate"

# Add + Commit en un solo paso: git acm "feat: nuevo módulo"
git config --global alias.acm '!git add . && git commit -m'

# Listar todas las configuraciones y alias activos
git config --global --list
```

---

## 5. Git Hooks (Automatización local)

Los **Git Hooks** son scripts ejecutables alojados en `.git/hooks/` (no se suben al repositorio remoto) que validan condiciones automáticamente antes o después de eventos de Git.

### Ejemplo 1: Validar formato de commits (`.git/hooks/commit-msg`)
Obliga a cumplir *Conventional Commits* antes de aceptar cualquier mensaje:

```bash
#!/bin/sh
if ! grep -qE "^(feat|fix|docs|style|refactor|test|chore):" "\$1"; then
  echo "Error: El mensaje debe iniciar con feat:, fix:, docs:, style:, refactor:, test: o chore:"
  exit 1
fi
```

### Ejemplo 2: Ejecutar pruebas antes del push (`.git/hooks/pre-push`)
```bash
#!/bin/sh
php artisan test
```

*(Nota: En sistemas Linux/macOS, otorgar permisos de ejecución al hook con `chmod +x .git/hooks/<nombre-hook>`).*
