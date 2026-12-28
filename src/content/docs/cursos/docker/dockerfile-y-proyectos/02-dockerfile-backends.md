---
title: Dockerfile y despliegue de backends
description: "Instrucciones clave de un Dockerfile, cómo aprovechar la caché por capas, el .dockerignore y plantillas listas para APIs en Python, Node y PHP."
tags:
   - docker
   - despliegue
sidebar:
  order: 2
---

## 1. Las instrucciones de un `Dockerfile` (sirven para cualquier lenguaje)

| Instrucción | ¿Qué hace en cristiano? |
| :--- | :--- |
| **`FROM <imagen>:<tag>`** | Elige la imagen base (siempre fijo una versión exacta para que no se rompa solo por una actualización). |
| **`WORKDIR /ruta`** | Crea y se mete en esa carpeta dentro del contenedor. Todo lo que venga después pasa ahí adentro. |
| **`COPY <mi_pc> <contenedor>`** | Copia archivos o carpetas de mi proyecto hacia el contenedor. |
| **`RUN <comando>`** | Corre comandos **mientras construyo** la imagen (`docker build`). Cada `RUN` crea una capa. |
| **`ENV CLAVE=valor`** | Define variables de entorno fijas dentro del contenedor. |
| **`EXPOSE <puerto>`** | Documenta en qué puerto interno escucha mi API (solo informativo, no abre el puerto en mi PC). |
| **`VOLUME ["/ruta"]`** | Marca una carpeta como persistente (crea un volumen anónimo si no paso `-v`). |
| **`CMD ["ejecutable", "arg"]`** | El comando que **arranca** mi API cada vez que levanto el contenedor (`docker run`). Solo manda el último `CMD`. |

:::tip[Regla rápida: `RUN` vs. `CMD`]
* **`RUN` construye:** corre una sola vez durante `docker build` (instalar librerías, compilar).
* **`CMD` arranca:** corre cada vez que enciendo el contenedor con `docker run` (encender el servidor o la API).
:::

---

## 2. Aprovechar la caché y usar `.dockerignore`

### ¿Por qué copio primero las dependencias y luego el código?

Docker guarda cada paso en caché. Si hago `COPY . .` desde el principio, cualquier coma que cambie en mi código hace que Docker vuelva a instalar todas las librerías desde cero en cada `docker build`.

```dockerfile
# 1. Copio SOLO el archivo de dependencias
COPY requirements.txt .

# 2. Instalo dependencias (esta capa queda en caché mientras requirements.txt no cambie)
RUN pip install --no-cache-dir -r requirements.txt

# 3. Ahora sí copio el resto de mi código al WORKDIR (/app)
# Primer '.' = raíz de mi proyecto en mi PC
# Segundo '.' = carpeta WORKDIR dentro del contenedor (/app)
COPY . .
```

:::note
 El mismo truco aplica para package.json (Node.js), composer.json (PHP) y go.mod (Go).
:::

### El .dockerignore
Es igual que el .gitignore: evita que Docker copie carpetas pesadas, credenciales o basura al construir la imagen.

```text
node_modules
venv
.venv
vendor
.git
*.git
.env
```
## 3. Reglas de red para que mi API no dé error de conexión

| Concepto | Valor incorrecto (no responde) | Valor correcto en Docker |
| --- | --- | --- |
| Dónde escucha mi API | `127.0.0.1` o `localhost` (solo se ve desde dentro del mismo contenedor). | `0.0.0.0` (acepta conexiones desde mi PC y otros contenedores). |
| Mapeo de puertos (`-p`) | Poner un puerto distinto al que usa mi API (ej. `-p 8080:80` cuando corre en `5000`). | El segundo número debe coincidir con el puerto real de la API (`-p 8080:5000`). |

:::caution[No usar la IP interna del contenedor]
Direcciones como `172.17.0.x` son internas de Docker y no se abren en el navegador de mi PC. Siempre entro con` http://localhost:<PUERTO_DE_MI_PC>` después de mapearlo con`` -p`.
:::

## 4. Plantillas listas por stack de backend

Recordatorio rápido:.

1. `-t api-python:1.0` → Nombre y versión de la imagen que estoy creando.
2. `--name api-py` → Alias del contenedor para no usar su ID raro.
3. `-p 8080:5000` → 8080 en mi PC / navegador → 5000 dentro del contenedor.

### Python (Flask)
```dockerfile
FROM python:3.12-alpine3.19
WORKDIR /app

# Dependencias en capa cacheable
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Resto del código
COPY . .

# Aceptar conexiones desde fuera del contenedor
ENV FLASK_APP=app.py
ENV FLASK_RUN_HOST=0.0.0.0

EXPOSE 5000
CMD ["python", "-m", "flask", "run", "--host=0.0.0.0", "--port=5000"]
```
```bash
docker build -t api-python:1.0 .
docker run -d --rm -p 8080:5000 --name api-py api-python:1.0
```

### Node.js (Express / API JS)

```dockerfile
FROM node:20-alpine
WORKDIR /app

# Instala solo dependencias de producción
COPY package*.json ./
RUN npm ci --omit=dev

COPY . .

EXPOSE 3000
CMD ["npm", "start"]
```

```bash
docker build -t api-node:1.0 .
docker run -d --rm -p 8080:3000 --name api-node api-node:1.0
```
### PHP (Servidor CLI / API)
```dockerfile
FROM php:8.2-cli-alpine
WORKDIR /app

# Dependencias de Composer optimizadas para producción
COPY composer.json composer.lock ./
RUN composer install --no-dev --optimize-autoloader

COPY . .

# Escuchar en 0.0.0.0 para que sea accesible desde mi PC
EXPOSE 8000
CMD ["php", "-S", "0.0.0.0:8000", "-t", "public"]
```

```bash
docker build -t api-php:1.0 .
docker run -d --rm -p 8080:8000 --name api-php api-php:1.0
```

## 5. Comprobar que mi API levantó bien

```bash
# Ver si está activa y qué puertos mapeó
docker ps

# Ver la salida del servidor (confirmar que escucha en 0.0.0.0)
docker logs -f <NOMBRE_CONTENEDOR>

# Probar un endpoint desde mi PC
curl http://localhost:8080/health

# Revisar qué variables de entorno cargó adentro
docker exec <NOMBRE_CONTENEDOR> env
```