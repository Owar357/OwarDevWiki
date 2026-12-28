---
title: Resolución de conflictos en Git
description: "Identificación de marcadores de conflicto, resolución manual o en VS Code y limpieza posterior al merge."
tags:
 - git
 - colaboración
 - comandos
sidebar:
  order: 2
---

## 1. ¿Cuándo ocurre un conflicto?

Un conflicto de fusión (*merge conflict*) sucede cuando dos ramas distintas modifican **las mismas líneas de un mismo archivo** (o una rama elimina un archivo que la otra modificó). Al ejecutar `git merge` o `git pull`, Git detiene el proceso e indica qué archivos requieren intervención manual.

---

## 2. Anatomía de un conflicto en el código

Al abrir el archivo en conflicto, Git inserta marcadores visuales delimitando ambas versiones:

```text
<<<<<<< HEAD
Código existente en la rama actual (donde se ejecuta el merge)
=======
Código entrante que proviene de la rama que se intenta fusionar
>>>>>>> nombre-rama-entrante
```

* **`<<<<<<< HEAD`:** Marca el inicio del cambio actual (rama receptora).
* **`=======`:** Divide el bloque actual del bloque entrante.
* **`>>>>>>> nombre-rama`:** Marca el final del cambio que llega desde la otra rama.

---

## 3. Proceso de resolución

1. **Identificar los archivos afectados:** Ejecutar `git status` para listar los archivos marcados como *both modified*.
2. **Seleccionar los cambios válidos:**
   * **Desde Visual Studio Code (recomendado):** Utilizar los botones interactivos sobre el bloque en conflicto:
     * *Accept Current Change:* Conserva únicamente el código de `HEAD`.
     * *Accept Incoming Change:* Conserva únicamente el código de la rama entrante.
     * *Accept Both Changes:* Mantiene ambos bloques consecutivos.
   * **De forma manual:** Editar el archivo dejando el código final deseado y eliminar por completo las líneas de marcadores (`<<<<<<<`, `=======`, `>>>>>>>`).
3. **Registrar la resolución:**
   ```bash
   git add .
   git commit -m "fix: resuelve conflicto de fusión en <archivo>"
   ```
   *(Atajo: Para archivos ya rastreados previamente por Git, `git commit -am "mensaje"` ejecuta `add` y `commit` en un solo paso).*

:::tip[Cancelar una fusión]
Si durante la resolución de un conflicto complejo se desea cancelar la operación y devolver el repositorio al estado exacto previo al intento de fusión, ejecutar:
```bash
git merge --abort
```
:::

---

## 4. Buena práctica tras finalizar

Una vez resuelto el conflicto y completado el `merge`, se debe **eliminar la rama secundaria** cuyo propósito ya concluyó para mantener limpio el árbol del repositorio:

```bash
git branch -d nombre-rama-entrante
```
