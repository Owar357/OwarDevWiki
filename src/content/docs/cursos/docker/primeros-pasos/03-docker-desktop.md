---
title: Conociendo Docker Desktop
description: Guía rápida de cada apartado de Docker Desktop, qué controles usar a diario y qué omitir.
tags:
   - docker
   - basico
sidebar:
  order: 3
---

## 1. Containers (Panel principal)

Muestra todas las instancias creadas en el equipo (**Running** en verde, **Exited** en gris), junto con su imagen base, puertos mapeados (ej. `5432:5432`) y consumo de RAM/CPU.

* **Start / Stop / Restart:** Enciende, detiene o reinicia el contenedor sin eliminarlo (útil tras modificar variables `.env`).
* **Logs:** Muestra la salida y los errores de la aplicación en tiempo real (esencial para comprobar si la base de datos o el servidor iniciaron correctamente).
* **Exec:** Abre una terminal **dentro** del contenedor (similar a una conexión SSH) para ejecutar `psql`, inspeccionar archivos o correr comandos `php artisan`.

:::tip[Caso de uso: PostgreSQL + Laravel]
Cuando se levanta PostgreSQL en Docker para evitar conflictos con instalaciones locales, desde este panel se verifica que el estado sea **Running**, se revisan los **Logs** si Laravel no logra conectar y se utiliza **Exec** para abrir `psql` y consultar las tablas.
:::

---

## 2. Images (Moldes y espacio en disco)

Lista todas las imágenes descargadas (`docker pull`) o construidas (`docker build`), indicando su **nombre:tag** (versión), fecha de creación y **tamaño en disco**.

* **▶️ Run:** Crea y ejecuta un contenedor nuevo solicitando puertos, nombre y volúmenes de forma visual.
* **🔍 Ver capas (*Layers*):** Al hacer clic sobre una imagen se inspecciona su construcción paso a paso, permitiendo detectar qué instrucción del `Dockerfile` ocupa más espacio.
* **🗑️ Delete:** Libera almacenamiento eliminando versiones antiguas *(nota: si existe algún contenedor asociado a la imagen, debe eliminarse el contenedor primero)*.

---

## 3. Volumes (Persistencia de datos)

Los contenedores son efímeros: al eliminarlos, se pierde todo su contenido interno. Un **Volume** funciona como un almacenamiento externo gestionado por Docker que vive fuera del contenedor para conservar datos permanentes.

* **Información disponible:** Lista de volúmenes creados, espacio ocupado en disco y contenedor al que están vinculados.
* **Uso habitual:** Verificar que una base de datos almacene información de forma persistente y eliminar volúmenes antiguos para liberar espacio.

:::caution[Persistencia en Bases de Datos]
Al levantar **PostgreSQL** en Docker, es indispensable asignar un volumen a `/var/lib/postgresql/data`. De este modo, aunque el contenedor se elimine o recree múltiples veces, las tablas y registros permanecen intactos.
:::

---

## 4. Builds (Historial y depuración de `docker build`)

Registra el detalle de cada construcción de imagen a partir de un `Dockerfile`, desglosando cada instrucción (`FROM`, `RUN`, `COPY`) de manera individual.

* **Utilidad principal:**
  * Identificar **en qué línea exacta falló** una instalación (por ejemplo, una extensión de PHP como `pdo_pgsql` o `composer install`) sin depender únicamente de la salida en consola.
  * Verificar qué pasos aprovecharon la **caché** de Docker y cuánto tarda o pesa cada capa para optimizar el `Dockerfile`.

---

## 5. Docker Hub (Repositorio en la nube)

Es el registro oficial de imágenes en la nube (`https://docker.com`), desde donde Docker descarga imágenes base (`docker pull`) y donde se pueden respaldar o compartir imágenes propias (`docker push`).

* **Funciones disponibles:** Buscar imágenes públicas, consultar sus etiquetas de versión (*tags*), iniciar sesión con una cuenta gratuita y subir imágenes personalizadas.

:::caution[Seguridad al descargar]
Al buscar imágenes (como `postgres`, `nginx` o `php`), conviene verificar siempre que cuenten con el sello **"Official Image"** o **"Verified Publisher"** para evitar imágenes de terceros con código malicioso.
:::

---

## 6. Logs (Visor interno de Docker Desktop)

No muestra los registros de las aplicaciones (para eso se utiliza *Containers → Logs*), sino los **logs internos del motor de Docker Desktop** y su integración con WSL2.

* **Cuándo consultarlo:** Únicamente cuando Docker Desktop queda bloqueado al iniciar o presenta fallos del sistema como *"Docker Engine stopped"*.

---

## 7. Kubernetes (Orquestación a gran escala)

Mientras Docker gestiona contenedores individuales (o conjuntos pequeños mediante Compose), **Kubernetes** automatiza cientos de contenedores distribuidos en múltiples servidores (balanceo de carga y auto-escalado).

* **Nota operativa:** Docker Desktop incluye un clúster local de prueba, pero se recomienda **mantenerlo desactivado** (`Enable Kubernetes`) salvo que se requiera practicar orquestación avanzada, ya que consume memoria RAM considerable en segundo plano.
