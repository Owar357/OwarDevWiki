---
title: Gestión de imágenes
description: "Descarga desde registros (pull), variantes de peso, construcción (build), etiquetado, filtrado, eliminación, publicación en Docker Hub y exportación/importación sin conexión."
tags:
   - docker
   - comandos
sidebar:
  order: 2
---

## 1. Descargar imágenes (`docker pull`)

Baja una imagen desde un registro sin ejecutarla todavía.

### Estructura lógica

```bash
# Docker Hub (registro por defecto): omito el dominio y la barra inicial
docker pull usuario/imagen:tag

# Imagen oficial de Docker Hub (Nginx, Alpine, Postgres): también omito el usuario
docker pull nginx:alpine

# Registro externo (GitHub Container Registry, AWS, etc.): pongo el dominio completo
docker pull ghcr.io/usuario/imagen:tag
```

### Ejemplos prácticos
```bash
# Imagen oficial (versión completa vs. liviana)
docker pull postgres:16
docker pull postgres:16-alpine

# Imagen de PHP para producción o CLI
docker pull php:8.2-fpm-alpine
docker pull php:8.2-cli-alpine

# Mi propia imagen desde Docker Hub
docker pull usuario_hub/mi-backend:v1

# Imagen desde un registro privado
docker pull [registro.dominio.com/proyecto/imagen:tag](https://registro.dominio.com/proyecto/imagen:tag)
```

### Diferencia entre variantes (Tags)

| Sufijo | ¿Qué trae? | Peso aproximado |
| :--- | :--- | :--- |
| `-alpine` | Basada en Alpine Linux (musl). Ultra liviana, ideal para producción. | ~80 – 100 MB |
| `-slim` | Debian recortado. Buen equilibrio entre ligereza y compatibilidad. | ~150 – 250 MB |
| *(sin sufijo)* | Versión completa con muchas herramientas y librerías preinstaladas. | ~500 MB+ |

## 2. Construir y etiquetar imágenes (`docker build` y `docker image tag`)

Siempre le pongo nombre y versión desde el inicio para evitar imágenes `<none>`.

```bash
# Construir imagen con nombre y versión
docker build -t nombre_imagen:1.0.0 .

# Reconstruir todas las capas ignorando la caché local
docker build -t nombre_imagen:1.0.0 . --no-cache

# Crear un alias (nueva etiqueta) sin volver a construir
docker image tag app_web:latest usuario_hub/app_web:1.0.0
```

| Comando / Opción | ¿Para qué me sirve? |
| :--- | :--- |
| `-t` / `--tag` | Asigna nombre y versión (ej. `sitio_web:latest`). |
| `.` (punto final) | Obligatorio. Le dice a Docker que use el Dockerfile de la carpeta actual. |
| `--no-cache` | Fuerza la reconstrucción completa sin usar la caché previa. |
| `docker image tag <origen> <destino>` | Crea un alias apuntando a la misma imagen (sin duplicarla). |

## 3. Listar, filtrar e inspeccionar imágenes

``` bash 
# Listar imágenes locales (-a incluye capas intermedias ocultas)
docker images
docker images -a

# Filtrar por nombre o etiqueta con comodines (*)
docker images --filter=reference="*:1.0"

# Alternativa con grep en Linux / WSL2
docker images | grep -E "1\.0|latest"

# Mostrar solo los IDs (útil para scripts)
docker images -q

# Mostrar IDs SHA-256 completos sin recortar
docker images --no-trunc

# Mostrar digests criptográficos
docker images --digests

# Salida con formato personalizado
docker images --format "{{.Repository}}:{{.Tag}} @ {{.ID}}"
```

| Opción / Flag | ¿Para qué me sirve? |
| :--- | :--- |
| `-a` | Incluye imágenes intermedias ocultas. |
| `-q` | Devuelve únicamente los `IMAGE ID`. |
| `--filter=reference="*:tag"` | Filtra por nombre o etiqueta. |
| `--no-trunc` | Muestra el SHA-256 completo (64 caracteres). |
| `--digests` | Muestra el digest inmutable de cada imagen. |
| `--format` | Define cómo quiero imprimir la salida en terminal. |

## 4. Eliminar imágenes
```bash
# Eliminar una imagen o quitarle una etiqueta específica
docker rmi nombre_imagen:etiqueta

# Equivalente por ID
docker image rm <IMAGE_ID>

# Forzar eliminación
docker rmi -f <IMAGE_ID>

# Limpiar todas las imágenes huérfanas (<none>)
docker image prune
```

| Comando | ¿Qué hace? |
| :--- | :--- |
| `docker rmi <imagen>:<tag>` | Elimina el tag indicado (acepta los primeros 3 o 4 caracteres del ID). |
| `docker rmi -f <IMAGE_ID>` | Fuerza el borrado ignorando advertencias. |
| `docker image prune` | Limpia imágenes huérfanas sin etiqueta ni contenedor asociado. |


:::caution[Imágenes con múltiples etiquetas]
Si una imagen tiene más de un tag, `docker rmi <repo>:<tag>` solo le quita ese alias. La imagen sigue en disco hasta que borre su última etiqueta o la elimine a la fuerza por IMAGE ID.
:::

## 5. Registros remotos y publicación en Docker Hub
Docker Hub es como GitHub pero para imágenes Docker: me sirve para guardarlas en la nube, versionarlas (v1.0, v1.1, latest) y bajarlas en otro equipo o servidor sin configurar todo a mano.

### Paso a paso para subir una imagen

``` bash
# 1. Iniciar sesión en Docker Hub (pide usuario y contraseña/token)
docker login -u usuario_hub

# 2. Construir la imagen con mi usuario como prefijo obligatorio
# Sintaxis: usuario_hub/nombre_imagen:etiqueta
docker build -t usuario_hub/nombre_imagen:1.0.0 .

# (Opcional) Si ya la tenía construida en local, solo le creo el alias con mi usuario
docker image tag nombre_imagen:1.0.0 usuario_hub/nombre_imagen:1.0.0

# 3. Subirla a Docker Hub
docker push usuario_hub/nombre_imagen:1.0.0
```

### Bajar y correr desde otro equipo

Si en otra PC ejecuto docker run con un repositorio remoto que no está en local, Docker lo descarga solo antes de arrancar el contenedor:

```bash
docker run -d --rm -p 8080:80 --name app_web usuario_hub/nombre_imagen:1.0.0
```

| Comando | ¿Para qué me sirve? |
| :--- | :--- |
| `docker login -u <usuario>` | Iniciar sesión en Docker Hub (o en otro registro). |
| `docker search <termino>` | Buscar imágenes públicas desde la terminal. |
| `docker push <usuario>/<imagen>:<tag>` | Subir mi imagen etiquetada al registro. |
| `docker pull <usuario>/<imagen>:<tag>` | Bajar una imagen sin ejecutarla. |


:::tip[Buenas prácticas antes de publicar]

- Etiquetas semánticas: Usar versiones claras (1.0.0, 2.1.0) además de latest para poder hacer rollback fácil.

- Descripción clara: En Docker Hub indicar qué puertos usa, qué variables de entorno necesita y la ruta principal.

  - Imágenes privadas: Si es código propietario, usar repositorios privados en Docker Hub o en la nube (AWS ECR, Google Artifact Registry, Azure Container Registry).
:::

## 6. Exportación e importación sin conexión (`save/load` y `export/import`)
Para respaldar o pasar imágenes por USB sin depender de internet ni de Docker Hub.

### Comparativa: `save / load` vs. `export / import`

| Par de comandos | Qué empaqueta | Conserva capas e historial | ¿Cuándo lo uso? |
| :--- | :--- | :--- | :--- |
| `docker save` / `docker load` | Una o varias imágenes completas. | Sí (`manifest.json`, metadatos y `layer.tar`). | Respaldar o mover imágenes entre PCs manteniendo etiquetas y capas. |
| `docker export` / `docker import` | El sistema de archivos de un contenedor. | No (deja una sola capa plana; no incluye volúmenes). | Compartir una foto exacta del sistema de archivos de un contenedor. |

### Flujo recomendado: `docker save` y `docker load` (Imágenes)
```bash
# 1. Exportar una imagen a .tar usando -o (recomendado en Windows y Linux)
docker save -o mi_app.tar usuario_hub/mi_app:1.0.0

# 2. (Opcional) Guardar varias imágenes en un solo .tar
docker save -o stack_completo.tar nginx:alpine usuario_hub/mi_app:1.0.0

# 3. Cargar la imagen en otra PC
docker load -i mi_app.tar

# 4. Comprobar que quedó cargada
docker images
```

:::caution[Error `archive/tar`: `invalid tar header` en Windows]
Usar > en PowerShell (`docker save imagen > archivo.tar`) suele corromper el archivo por la codificación de texto, y renombrarlo a `.rar `no cambia su formato (Docker siempre genera un `.tar`).

Para evitar el error en Windows:

- Usar siempre el flag `-o` (`docker save -o archivo.tar imagen`) en lugar de `>`.

Mantener la extensión .tar.

Si sigue fallando, correrlo desde WSL2 / Git Bash.
:::

### ¿Qué trae por dentro un `.tar` de `docker save`?

- `manifest.json`: Índice con el orden de las capas y la etiqueta de la imagen.

- Carpetas con `layer.tar`: Cada capa es un paso del `Dockerfile` (instalar una librería, copiar archivos, etc.), para reconstruir la imagen exactamente igual.

### Alternativa: `docker export` y `docker import` (Contenedores)

```bash
# Exportar el sistema de archivos de un contenedor (sin historial ni volúmenes)
docker export -o contenedor_plano.tar nombre_contenedor

# Importarlo como una nueva imagen plana
docker import contenedor_plano.tar mi_imagen_plana:1.0
```