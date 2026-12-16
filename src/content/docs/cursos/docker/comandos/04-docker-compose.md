---
title: Docker Compose (Uso diario)
description: Comandos esenciales para orquestar múltiples servicios desde un archivo docker-compose.yml.
sidebar:
  order: 4
---

## Comandos principales

Cuando un proyecto define varios servicios (por ejemplo, Backend + Base de Datos + Redis) en un archivo `docker-compose.yml`:

* **Levantar todos los servicios en segundo plano:**
  ```bash
  docker compose up -d
  ```
  *(Añadir `--build` si se modificó el `Dockerfile` y se requiere reconstruir las imágenes).*

* **Detener y eliminar los contenedores y redes creados por Compose:**
  ```bash
  docker compose down
  ```
  :::caution[Conservación de datos]
  `docker compose down` mantiene intactos los volúmenes de base de datos. Solo si se añade `-v` (`docker compose down -v`) se borrarán los volúmenes asociados.
  :::

* **Ver el estado de los servicios del proyecto actual:**
  ```bash
  docker compose ps
  ```

* **Monitorear logs unificados en tiempo real:**
  ```bash
  docker compose logs -f
  ```
  *(Para ver los logs de un solo servicio: `docker compose logs -f nombre_servicio`).*
