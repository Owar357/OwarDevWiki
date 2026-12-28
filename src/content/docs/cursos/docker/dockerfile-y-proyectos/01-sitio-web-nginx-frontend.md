---
title: Despliegue de sitio web estático con Nginx
description: "Cómo crear un Dockerfile con nginx:alpine para empaquetar y servir un frontend o sitio estático (HTML/CSS/JS) en Docker."
tags:
   - docker
   - despliegue
sidebar:
  order: 1
---

## 1. Preparación rápida en VS Code

* **Extensión:** Instalar la extensión oficial **Docker** (de Microsoft) para tener autocompletado y colores en la sintaxis.
* **Archivo:** Crear un archivo llamado exactamente **`Dockerfile`** (sin `.txt` ni ninguna extensión) en la **raíz** del proyecto.

:::note[¿Para qué proyectos me sirve esta receta?]
Solo para **Frontend / sitios estáticos** (HTML, CSS y JS ya compilado). Nginx se limita a entregar archivos listos al navegador; no ejecuta código de servidor. Para backends (PHP/Laravel, Node, Python, Java) necesito otras recetas.
:::

---

## 2. El `Dockerfile` (siempre lleva `COPY`)

```dockerfile
# 1. Imagen base: Nginx sobre Alpine (Linux ultraligero)
FROM nginx:alpine

# 2. Copiar todo mi proyecto a la carpeta donde Nginx busca el index.html
# COPY <carpeta_en_mi_PC> <carpeta_dentro_del_contenedor>
COPY . /usr/share/nginx/html
```

:::tip
Si tengo un archivo .dockerignore en la raíz, Docker ignora automáticamente todo lo que liste ahí (como .git, node_modules, etc.) al ejecutar COPY.
:::

## 3. Construir y levantar el contenedor
Desde la terminal ubicada en la raíz del proyecto (donde está el Dockerfile):

```bash
# 1. Construir y etiquetar la imagen (el punto final '.' es obligatorio)
docker build -t sitio_web:latest .

# 2. Levantar el servidor web (puerto 8080 de mi PC -> puerto 80 de Nginx)
docker run -d --rm -p 8080:80 --name web sitio_web:latest
```

- Ver en mi navegador: http://localhost:8080

- Apagarlo: docker stop web (como lleva --rm, se borra solo al detenerse).

:::tip[Si solo estoy editando HTML/CSS en local]
En lugar de repetir docker build cada vez que guardo un cambio, le enchufo un Bind Mount al levantar el contenedor (el COPY del Dockerfile no lo quito)
:::

```bash
docker run -d --rm -p 8080:80 -v "C:/ruta/a/mi/sitio:/usr/share/nginx/html" --name web sitio_web:latest
```

## 4. Comprobar que todo quedó bien
- Entrar al contenedor para ver si se copiaron mis archivos:

```bash
docker exec -it web sh
```

- Adentro corro `ls /usr/share/nginx/html` para revisar que esté mi `index.html`, y salgo con `exit`.

- Si olvidé el `-t` y me quedó una imagen `<none>`:
  La veo con `docker images -a`, la borro con `docker rmi -f <ID>` o limpio todas las huérfanas con `docker image prune`.

