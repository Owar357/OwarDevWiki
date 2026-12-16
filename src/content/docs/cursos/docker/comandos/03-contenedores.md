---
title: Gestión de contenedores
description: Ejecución (docker run), ciclo de vida, mapeo de puertos, logs y acceso interno (exec).
sidebar:
  order: 3
---

## 1. Crear y ejecutar un contenedor (`docker run`)

Transforma una imagen en una instancia en ejecución:

```bash
docker run -it --rm -d -p 8080:80 --name web sitio_web:latest
```

### Flags principales

| Flag | Función |
| :--- | :--- |
| **`-d`** | *Detached*: Ejecuta en segundo plano y libera la consola. |
| **`-p 8080:80`** | Mapea puertos (`PUERTO_HOST : PUERTO_CONTENEDOR`). |
| **`--name web`** | Asigna un identificador legible al contenedor. |
| **`--rm`** | Elimina el contenedor automáticamente al detenerse (útil para pruebas). |
| **`-e VAR=valor`** | Inyecta variables de entorno al contenedor. |
| **`-v vol:/ruta`** | Monta un volumen persistente para conservar datos. |

### Caso práctico: Levantar PostgreSQL persistente
```bash
docker run --name mi-postgres -e POSTGRES_PASSWORD=secreto -p 5432:5432 -v postgres_data:/var/lib/postgresql/data -d postgres:16
```

---

## 2. Ciclo de vida y monitoreo

* **Listar contenedores activos:**
  ```bash
  docker ps
  ```
  *(Añadir `-a` para mostrar también los contenedores detenidos).*

* **Iniciar, detener o reiniciar un contenedor existente:**
  ```bash
  docker start nombre-o-id
  docker stop nombre-o-id
  docker restart nombre-o-id
  ```

* **Eliminar un contenedor:**
  ```bash
  docker rm nombre-o-id
  ```
  *(Debe estar detenido previamente, o bien forzar con `docker rm -f nombre-o-id`).*

---

## 3. Depuración y acceso interno

* **Consultar logs en consola:**
  ```bash
  docker logs nombre-o-id
  docker logs -f nombre-o-id   # -f (follow) mantiene la salida en tiempo real
  ```

* **Abrir una terminal dentro del contenedor:**
  ```bash
  docker exec -it nombre-o-id bash
  ```
  *(Si la imagen es tipo Alpine y no incluye `bash`, utilizar `sh`)*:
  ```bash
  docker exec -it nombre-o-id sh
  ```
