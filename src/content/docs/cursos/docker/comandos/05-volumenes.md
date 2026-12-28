---
title: Volúmenes y persistencia (Bind Mounts vs. Volumes)
description: "Cómo evitar que mis datos se borren al eliminar un contenedor, cuándo y dónde se conectan, diferencia entre Bind Mount y Named Volume, y ejemplos reales."
tags:
   - docker
   - comandos
sidebar:
  order: 5
---

## 1. La idea en un diagrama (el "disco duro externo")

Por defecto, un contenedor es **desechable**: si lo borro o lo actualizo (`v1` → `v2`), todo lo que se guardó adentro desaparece.

Un **volumen** NO es un servidor; es simplemente un **disco duro externo** enchufado al contenedor:

```mermaid
flowchart LR
  A["Contenedor PostgreSQL v1<br/>(lo puedo quemar / borrar)"] -->|enchufado| V["Volumen: postgres_data<br/>(mis tablas y archivos siguen intactos aquí)"]
  B["Contenedor PostgreSQL v2<br/>(al conectarlo lee todo)"] -->|enchufado| V

  classDef contenedor fill:#1e3a5f,stroke:#3b82f6,stroke-width:2px,color:#e2e8f0
  classDef volumen fill:#14532d,stroke:#22c55e,stroke-width:2px,color:#e2e8f0

  class A,B contenedor
  class V volumen
```

Para qué me sirve en la práctica:

- No perder datos: Puedo borrar y recrear mi contenedor de base de datos sin perder ni una tabla.

- Actualizar sin miedo: Paso de una imagen v1 a v2 y le enchufo el mismo volumen.

- Programar en vivo (Bind Mount): Edito un archivo en VS Code y lo veo al instante en el navegador sin volver a hacer `docker build`.

## 2. ¿Cuándo y dónde se conectan? (Regla importante)
:::caution
Los volúmenes y los Bind Mounts NO se conectan a la imagen ni en el Dockerfile. Se conectan al momento de levantar el contenedor (con docker run -v ... o dentro de compose.yaml).
:::

- Al crear la imagen (docker build / Dockerfile): NO se conectan. La imagen es solo la "receta" estática. Ahí solo uso COPY si quiero meter código o archivos fijos.

- Al levantar el contenedor (docker run o docker compose up): Aquí sí. En ese exacto instante le digo a Docker: "levanta este contenedor y enchúfale este volumen o esta carpeta de mi PC".

- Cuando el proyecto ya está corriendo: Ya no puedo enchufarle un volumen nuevo "en caliente". Si me faltó conectarlo, detengo/borro el contenedor (docker rm -f) y lo vuelvo a levantar agregando el -v.

| Pregunta | Named Volume (BD / subidas) | Bind Mount (programar en vivo) |
| :--- | :--- | :--- |
| ¿Se pone en el Dockerfile? | No | No |
| ¿Se conecta a la imagen? | No, se conecta al contenedor | No, se conecta al contenedor |
| ¿Dónde se crea? | Lo crea Docker solo (o `docker volume create`) | Es la carpeta que ya tengo en mi PC |
| ¿Se puede agregar con el contenedor ya corriendo? | No, toca recrear el contenedor | No, toca recrear el contenedor |
| ¿Cómo lo reconozco en `-v`? | Lleva un nombre (`datos_db:/ruta`) | Lleva una ruta (`./carpeta:/ruta` o `/ruta/absoluta:/ruta`) |

### ¿El Bind Mount y el Named Volume son para Frontend o Backend?

Bind Mount `(./carpeta:/app)`: Sirve para los dos mientras estoy programando. Los pongo en el frontend (para ver cambios de `Vue/React/HTML` al guardar) y en el backend (para ver cambios de `Laravel/Node/Python` al guardar sin reconstruir la imagen).

Named Volume `(datos_db:/ruta)`: Casi siempre es para `Base de Datos` y `Backend` (`Postgres, MySQL, Redis, o carpetas uploads`/ `donde los usuarios suben fotos o PDFs`). En un frontend puro casi nunca se usa porque el frontend no guarda datos de usuarios.

### ¿Por qué se usa COPY en el Dockerfile si en desarrollo uso Bind Mount?

El Dockerfile siempre lleva COPY . . porque su trabajo es crear una imagen completa y lista (para producción o para pasársela a alguien más).

En desarrollo, cuando levantas con compose.yaml y le pones un Bind Mount (./backend:/app), tu carpeta de Windows tapa / reemplaza lo que copió el COPY en tiempo real. Así no tienes que hacer docker build ante cada cambio mínimo. Solo vuelves a hacer docker compose up --build cuando instalas una librería nueva o cambias el Dockerfile.

En producción, quitas el Bind Mount del compose.yaml y la app corre usando únicamente lo que empaquetó el COPY.


### En donde va agregado el Bind Mount

| Archivo | En desarrollo (mi PC) | En producción (el servidor) |
| :--- | :--- | :--- |
| **Dockerfile** | Lleva `COPY . .` (se queda siempre). | Lleva `COPY . .` (no lo tocas). |
| **compose.yaml** | Lleva el Bind Mount (`- ./backend:/app`) para "tapar" el `COPY` y que se vea mis cambios de VS Code en vivo sin reconstruir. | Quito el Bind Mount (`- ./backend:/app`) para que el contenedor use el código limpio y cerrado que ya empaquetó el `COPY`. |

## 3. Los 3 tipos de montaje (-v ORIGEN:DESTINO)

| Tipo | ¿Cómo se escribe? | ¿En cristiano para qué lo uso? |
| :--- | :--- | :--- |
| **Named Volume** | `-v datos_db:/ruta/en/contenedor` | Docker guarda la carpeta en un rincón seguro. Ideal para bases de datos y archivos de usuarios (producción). |
| **Bind Mount** | `-v ./mi_carpeta:/ruta/en/contenedor` | Enchufa una carpeta exacta de mi PC directo al contenedor. Ideal para programar en vivo. |
| **Anonymous Volume** | `-v /ruta/en/contenedor` | Igual que el Named, pero Docker le pone un nombre aleatorio. Casi no lo uso porque luego cuesta ubicarlo. |


### Regla rápida: ¿uso volumen o COPY?

| Si quiero... | ¿Qué uso? | Motivo |
| :--- | :--- | :--- |
| Guardar una base de datos (Postgres, MySQL, Redis) | **Named Volume** | Si borro el contenedor, mis datos sobreviven. |
| Guardar fotos, PDFs o facturas subidas por usuarios | **Named Volume** | No se pueden perder al actualizar la app. |
| Ver cambios de mi código al instante en local | **Bind Mount** | Me ahorro hacer docker build cada 2 minutos. |
| Empaquetar mi app final para producción | **COPY** (en Dockerfile) | La imagen debe ir lista y cerrada, sin depender de carpetas de mi PC. |


## 4. Ejemplos reales de conexión (Backend, BD y desarrollo en vivo)

### A. Conectar un Named Volume (BD o archivos subidos) con Docker Run por si lo olvide en el archivo .yaml
No tengo que crear ninguna carpeta a mano en Windows. Si uso docker run -v o compose.yaml, Docker lo crea solo si no existe.

Con docker run:

```bash
# Enchufo el volumen 'archivos_backend' a la carpeta donde mi API guarda PDFs/imágenes
docker run -d --name mi-api -p 8000:8000 -v archivos_backend:/app/uploads mi-backend:1.0
```
### B. Conectar un Named Volume (BD o archivos subidos) Con compose.yaml (lo que usaré casi siempre):

```yaml
services:
  db:
    image: postgres:16
    volumes:
      # NOMBRE_DEL_VOLUMEN : RUTA_DENTRO_DEL_CONTENEDOR
      - postgres_data:/var/lib/postgresql/data

  backend:
    build: ./backend
    volumes:
      # Lo que mi API guarde en /app/uploads sobrevive aunque borre el contenedor
      - archivos_backend:/app/uploads

# Aquí abajo es donde le aviso a Docker Compose que cree esos volúmenes
volumes:
  postgres_data:
  archivos_backend:
```

### C. Conectar un Bind Mount (programar en vivo) escrito directamente en .yaml 
La carpeta ya existe en mi PC (por ejemplo C:/proyectos/mi-app/backend). Solo la uso cuando estoy programando en local para no hacer docker build cada rato.

``` yaml
services:
  backend:
    build: ./backend
    ports:
      - "8000:8000"
    volumes:
      # En Compose sí puedo usar './' porque toma la ruta donde está el compose.yaml
      - ./backend:/app
```

:::caution
(En un Bind Mount no tengo que declararlo al final en volumes: porque la carpeta ya existe en mi PC).
:::

### D. Conectar un Bind Mount (programar en vivo) Con docker run en Windows (PowerShell / CMD):

En Windows fuera de WSL2, las rutas relativas (./sitio) suelen fallar. Uso la ruta completa, con barras normales / y entre comillas dobles:

``` bash
# Backend / proyecto en vivo
docker run -d --name mi-api -p 8000:8000 -v "C:/proyectos/mi-app/backend:/app" mi-backend:1.0

# Ejemplo con Nginx sirviendo una carpeta local
docker run -d --rm -p 8080:80 -v "C:/ruta/al/proyecto/sitio:/usr/share/nginx/html/sitio" --name web nginx
```

### E. Conectar un Bind Mount (programar en vivo) Con docker run en Linux / macOS / WSL2:
```bash
docker run -d --rm -p 8080:80 -v "$(pwd)/sitio:/usr/share/nginx/html/sitio" --name web nginx
```

:::tip[Tip para evitar error 404 al montar en Nginx:]
La ruta de destino define la URL en el navegador:

- Si monto en `/usr/share/nginx/html/sitio` → entro a `http://localhost:8080/sitio/`

- Si monto directo en `/usr/share/nginx/html` → entro a `http://localhost:8080/`
:::

## 5. Comandos del día a día (docker volume)

```bash
# Crear un volumen con nombre (mi "disco duro externo")
docker volume create datos_db

# Ver todos los volúmenes que tengo creados
docker volume ls

# Ver en qué ruta real de mi PC lo guardó Docker
docker volume inspect datos_db

# Borrar un volumen (solo deja si ningún contenedor lo está usando)
docker volume rm datos_db

# Limpiar todos los volúmenes huérfanos que nadie usa
docker volume prune
```

## 6. No confundir `COPY` vs. `VOLUME` vs. `-v`

| Dónde va | Cuándo pasa | ¿Qué hace realmente? |
| :--- | :--- | :--- |
| **COPY** (en Dockerfile) | Al construir (`docker build`) | Mete los archivos dentro de la imagen para siempre. |
| **VOLUME ["/ruta"]** (en Dockerfile) | Al correr (`docker run`) | Solo marca la carpeta como persistente (crea un volumen anónimo si no paso `-v`). **NO** conecta carpetas de mi PC. |
| **-v origen:destino** (en `docker run` / Compose) | Al correr (`docker run`) | Es el que de verdad enchufa mi Named Volume o mi carpeta local (Bind Mount). |