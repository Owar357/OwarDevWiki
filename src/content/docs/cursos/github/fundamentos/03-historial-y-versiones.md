---
title: Historial, versiones y corrección de errores
description: "Uso de git reset vs git revert, gestión de versiones con git tag, navegación con checkout y alias de logs."
tags:
  - git
  - comandos
sidebar:
  order: 3
---

## 1. `git reset` vs `git revert` (Deshacer cambios)

Ambos comandos permiten corregir errores en el historial, pero operan de manera opuesta respecto a la integridad de los commits:

| Comando | Comportamiento técnico | Cuándo utilizarlo |
| :--- | :--- | :--- |
| **`git reset`** | Retrocede el puntero del repositorio a un commit anterior, **eliminando** los commits posteriores como si nunca hubieran existido. | Únicamente en ramas locales privadas que aún no se han subido (`push`) al servidor remoto. |
| **`git revert`** | Crea un **nuevo commit** que deshace exactamente los cambios introducidos por un commit anterior, sin borrar el historial previo. | Obligatorio en ramas compartidas (`main`, `develop`) donde reescribir el historial rompería el trabajo del equipo. |

### Ejemplos prácticos

```bash
# Retroceder un commit conservando los cambios modificados en el área de trabajo
git reset --soft HEAD~1

# Retroceder un commit descartando por completo los cambios realizados (destructivo)
git reset --hard <hash-del-commit>

# Crear un commit inverso seguro para deshacer un commit específico ya publicado
git revert <hash-del-commit>
```

---

## 2. Etiquetas de versión (`git tag`)

Las etiquetas permiten marcar puntos específicos en el historial (generalmente lanzamientos o *releases* como `v1.0.0`).

* **Listar etiquetas existentes:**
  ```bash
  git tag
  ```

* **Crear una etiqueta anotada con mensaje descriptivo:**
  ```bash
  git tag -a v1.0 -m "Primera versión estable"
  ```
  *(Flags: `-a` crea un tag anotado con metadatos; `-m` adjunta el mensaje descriptivo).*

* **Inspeccionar los detalles y cambios de una etiqueta:**
  ```bash
  git show v1.0
  ```

* **Eliminar una etiqueta local:**
  ```bash
  git tag -d v1.0
  ```

:::tip[Convención de versionado]
No se etiqueta cada commit individual. Se recomienda acordar con el equipo el uso de **Versionado Semántico** (`MAJOR.MINOR.PATCH`, ej. `v1.2.0`) para hitos importantes.
:::

---

## 3. Inspección temporal (`git checkout`)

Permite desplazarse a un commit específico para revisar el estado del proyecto en ese punto del tiempo antes de volver a la rama principal:

```bash
# Viajar a un commit específico para inspección (modo Detached HEAD)
git checkout <hash-del-commit>

# Regresar al estado más reciente de la rama principal
git checkout main
```

---

## 4. Historial gráfico en consola (`git superlog`)

Es posible configurar un alias global (se ejecuta una sola vez en la terminal) para visualizar el árbol de ramas, hashes abreviados, fechas relativas y autores con formato limpio:

```bash
git config --global alias.superlog "log --graph --abbrev-commit --decorate --date=relative --format=format:'%C(bold blue)%h%C(reset) - %C(bold green)(%ar)%C(reset) %C(white)%s%C(reset) %C(dim white)- %an%C(reset)%C(bold yellow)%d%C(reset)' --all"
```

Una vez registrado, se invoca desde cualquier repositorio mediante:

```bash
git superlog
```
