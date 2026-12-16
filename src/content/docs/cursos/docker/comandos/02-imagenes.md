---
title: Gestión de imágenes
description: Descarga desde registros (pull), variantes de peso, construcción (build) y eliminación.
sidebar:
  order: 2
---

## 1. Descargar imágenes (`docker pull`)

Permite descargar una imagen desde un registro sin ejecutarla todavía.

### Estructura lógica
```text
docker pull [registro/]usuario/imagen:tag
```
* **Sin registro:** Asume Docker Hub por defecto.
* **Sin usuario:** Asume imagen oficial (*Official Image*, como `postgres`, `nginx`, `php`).
* **Sin tag:** Asume la etiqueta `latest`.

### Ejemplos prácticos
```bash
# Imagen oficial (versión completa vs. liviana)
docker pull postgres:16
docker pull postgres:16-alpine

# Imagen de PHP para producción o CLI
docker pull php:8.2-fpm-alpine
docker pull php:8.2-cli-alpine

# Imagen propia desde Docker Hub
docker pull owar/agroferreteria-backend:v1

# Imagen desde un registro privado
docker pull registro.universidad.edu/proyecto/imagen:tag
```

### Diferencia entre variantes (*Tags*)

| Sufijo | Base y características | Peso aproximado |
| :--- | :--- | :--- |
| **`-alpine`** | Basada en Alpine Linux (`musl`). Ultra liviana, ideal para producción. | ~80 - 100 MB |
| **`-slim`** | Basada en Debian recortado. Equilibrio entre ligereza y compatibilidad. | ~150 - 250 MB |
| *(sin sufijo)* | Versión completa con múltiples herramientas y librerías preinstaladas. | ~500 MB+ |

---

## 2. Construir y etiquetar imágenes (`docker build`)

Siempre se recomienda asignar nombre y etiqueta desde el inicio para evitar imágenes `<none>`:

```bash
docker build -t nombre_imagen:etiqueta .
```
* **`-t` (tag):** Asigna nombre y versión (ej. `sitio_web:latest`).
* **`.` (punto final):** Obligatorio. Indica que se utilice el `Dockerfile` del directorio actual.

---

## 3. Listar y eliminar imágenes

* **Ver imágenes locales:**
  ```bash
  docker images
  ```
  *(Usar `docker images -a` para incluir capas intermedias ocultas).*

* **Eliminar una imagen:**
  ```bash
  docker rmi nombre_imagen:etiqueta
  ```
  *(Se puede usar los primeros **3 o 4 caracteres del ID** y añadir `-f` para forzar el borrado si no tiene contenedores activos).*
