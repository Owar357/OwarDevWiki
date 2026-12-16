---
title: Sistema, ayuda y limpieza
description: Comandos de diagnóstico, documentación integrada y liberación de espacio en disco.
sidebar:
  order: 1
---

## 1. Diagnóstico y documentación

* **Verificar versión instalada:**
  ```bash
  docker --version
  ```

* **Consultar estado del motor (CPU, RAM, contenedores activos e imágenes):**
  ```bash
  docker info
  ```

* **Listar todos los comandos disponibles:**
  ```bash
  docker --help
  ```

* **Consultar opciones de un comando específico:**
  ```bash
  docker build --help
  docker run --help
  ```

---

## 2. Limpieza de disco (Troubleshooting)

Cuando se acumulan imágenes sin etiqueta (`<none>`), contenedores detenidos o caché innecesaria:

* **Eliminar únicamente imágenes huérfanas (`<none>`):**
  ```bash
  docker image prune
  ```

* **Eliminar todos los contenedores detenidos:**
  ```bash
  docker container prune
  ```

* **Limpieza profunda (borra contenedores detenidos, redes sin uso e imágenes huérfanas):**
  ```bash
  docker system prune
  ```
  *(Nota: Añadir `-a` elimina también imágenes descargadas que no estén asociadas a ningún contenedor activo).*
