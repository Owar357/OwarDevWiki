---
title: Despliegue de sitio web estático con Nginx
description: Creación de un Dockerfile con nginx:alpine para empaquetar y servir archivos estáticos (HTML/CSS/JS).
sidebar:
  order: 1
---

## 1. Preparación del entorno en VS Code

* **Extensión recomendada:** Instalar la extensión oficial **Docker** (de Microsoft) para obtener autocompletado y resaltado de sintaxis.
* **Nombre y ubicación:** Crear un archivo llamado exactamente **`Dockerfile`** (sin extensiones como `.txt` o `.docker`) en la **carpeta raíz** del proyecto.

:::note[Alcance de esta receta]
Este flujo con **Nginx** aplica específicamente para **Frontend / sitios estáticos** (HTML, CSS, JS compilado), ya que Nginx sirve archivos listos sin ejecutar lógica de servidor. Para proyectos Backend (PHP/Laravel, C#, Java) se requieren instrucciones adicionales.
:::

---

## 2. Estructura del `Dockerfile`

```dockerfile
# 1. IMAGEN BASE
# Descarga el servidor web Nginx en su variante 'alpine' (Linux ultraligero).
FROM nginx:alpine

# 2. COPIAR ARCHIVOS AL CONTENEDOR
# Sintaxis: COPY <origen_en_host> <destino_en_contenedor>
# - Origen (.): Todo el contenido de la carpeta raíz donde reside el Dockerfile.
# - Destino (/usr/share/nginx/html): Ruta por defecto donde Nginx busca el archivo 'index.html'.
COPY . /usr/share/nginx/html
```

*(Nota: Si existe un archivo `.dockerignore` en la raíz, Docker omitirá automáticamente los archivos o carpetas listados allí al ejecutar `COPY`).*

---

## 3. Construcción y ejecución

### Paso 1: Construir y etiquetar la imagen
Desde la terminal ubicada en la raíz del proyecto (donde está el `Dockerfile`):

```bash
docker build -t sitio_web:latest .
```

### Paso 2: Levantar el servidor web
Ejecutar el contenedor mapeando el puerto `8080` local al puerto `80` interno de Nginx:

```bash
docker run -d --rm -p 8080:80 --name web sitio_web:latest
```

* **Acceso en navegador:** `http://localhost:8080`
* **Detener el servidor:** `docker stop web` *(al incluir `--rm`, el contenedor se elimina automáticamente al detenerse)*.

---

## 4. Verificación y diagnóstico

* **Confirmar que los archivos se copiaron correctamente dentro del contenedor:**
  ```bash
  docker exec -it web sh
  ```
  *(Dentro de la consola del contenedor, ejecutar `ls /usr/share/nginx/html` para comprobar que `index.html` esté presente y salir con `exit`)*.

* **Si la imagen quedó sin nombre (`<none>`) por omitir `-t`:**
  Listar imágenes ocultas con `docker images -a`, eliminar por ID con `docker rmi -f <ID>` o limpiar huérfanas con `docker image prune` *(ojo con la ortografía: `image`, no `iamge`)*.
