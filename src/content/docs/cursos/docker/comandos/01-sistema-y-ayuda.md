---
title: Sistema, ayuda y limpieza
description: "Comandos rápidos para ver mi versión de Docker, revisar cuánto espacio está ocupando y limpiar basura sin borrar mis datos."
tags:
   - docker
   - comandos
sidebar:
  order: 1
---

## 1. Diagnóstico y ayuda rápida

| Comando | ¿Para qué me sirve? |
| :--- | :--- |
| `docker --version` | Ver qué versión de Docker tengo instalada. |
| `docker info` | Revisar si el motor está corriendo bien, cuánta CPU/RAM usa y cuántos contenedores e imágenes tengo. |
| `docker --help` | Listar todos los comandos disponibles si se me olvidó alguno. |
| `docker <comando> --help` | Ver todas las flags de un comando específico (ej. `docker build --help`, `docker run --help`). |

```bash
# Verificar versión instalada
docker --version

# Estado del motor (CPU, RAM, contenedores activos e imágenes)
docker info

# Ayuda general o de un comando en particular
docker --help
docker build --help
docker run --help
```

## 2. Limpieza de disco (cuando Docker se come mi espacio)
Con el tiempo se acumulan imágenes `<none>`, contenedores viejos detenidos y caché de builds. Primero puedo ver cuánto espacio está ocupando todo y luego limpiar según qué tan agresivo quiera ser:

``` bash
# Ver cuánto espacio en disco están usando mis imágenes, contenedores, volúmenes y caché
docker system df
```

| Comando | ¿Qué borra? | Nivel de riesgo |
| :--- | :--- | :--- |
| `docker image prune` | Solo imágenes huérfanas (`<none>`) sin etiqueta ni uso. | Seguro |
| `docker container prune` | Todos los contenedores que ya están detenidos. | Seguro |
| `docker volume prune` | Volúmenes huérfanos que ningún contenedor está usando. | Ojo: revisar antes de confirmar si no necesito algún respaldo. |
| `docker system prune` | Contenedores detenidos + redes sin uso + imágenes huérfanas (`<none>`). | Seguro (no toca mis volúmenes ni imágenes en uso). |
| `docker system prune -a` | Todo lo anterior + cualquier imagen descargada que no tenga un contenedor corriendo en ese momento. | Medio: me tocará volver a descargar imágenes la próxima vez que levante otro proyecto. |

```bash
# Limpiar solo imágenes huérfanas (<none>)
docker image prune

# Borrar contenedores detenidos
docker container prune

# Limpieza general segura (contenedores detenidos, redes e imágenes huérfanas)
docker system prune

# Limpieza profunda (incluye imágenes sin contenedor activo)
docker system prune -a
```

:::caution[Ojo con mis volúmenes (bases de datos)]
docker system prune y docker system prune -a NO borran mis volúmenes (las tablas de mi BD siguen a salvo). Solo si le agrego --volumes se borrarán los volúmenes que no estén en uso.
:::