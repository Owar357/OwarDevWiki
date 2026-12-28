---
title: Despliegue Fullstack con Docker Compose (Frontend + API + BD)
description: "Cómo conectar un frontend, una API backend y una base de datos en un solo compose.yaml usando red interna, Bind Mounts en desarrollo y Nginx como Reverse Proxy."
tags:
   - docker
   - despliegue
sidebar:
  order: 3
---

## 1. La idea en un diagrama (Formato API)

Al levantar todos los servicios con un solo **`compose.yaml`**, Docker crea una **red privada automática** entre ellos para que se encuentren por su **nombre de servicio**:

```text
  [ Mi navegador ]
     ├── http://localhost:8080  ──▶  [ Contenedor frontend :80 ]   (Bind Mount: ./frontend)
     └── http://localhost:5000  ──▶  [ Contenedor backend  :5000 ] (Bind Mount: ./backend)
                                              │
                                              ▼  (Red interna: db:5432)
                                     [ Contenedor db :5432 ]       (Named Volume: postgres_data)
```

Reglas rápidas para no perderme:

- Desde mi navegador uso localhost y el puerto publicado (8080 o 5000).

- Entre contenedores nunca uso localhost (apuntaría al propio contenedor). Uso el nombre del servicio definido en compose.yaml (ej. http://backend:5000 o db:5432).

- Un solo compose.yaml en la raíz orquesta todo, pero cada servicio tiene su propio Dockerfile dentro de su carpeta (frontend/Dockerfile y backend/Dockerfile), ambos con COPY . ..

## 2. Estructura de carpetas

```text
mi-proyecto/
├── compose.yaml          # Un solo archivo que levanta Frontend + API + BD
├── backend/
│   └── Dockerfile        # Receta de la API (puerto 5000, siempre lleva COPY)
└── frontend/
    └── Dockerfile        # Receta del cliente web (puerto 80, siempre lleva COPY)
```

3. `compose.yaml` en formato API (Desarrollo en vivo)
No se incluye la línea `version:` porque está obsoleta en Docker Compose moderno.

```yaml
services:
  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_DB: mi_app
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: secret
    volumes:
      # Named Volume: si borro el contenedor, mis tablas siguen intactas aquí
      - postgres_data:/var/lib/postgresql/data

  backend:
    build: ./backend          # Carpeta donde está el Dockerfile de la API
    ports:
      - "5000:5000"           # "PUERTO_EN_MI_PC : PUERTO_DE_LA_API" (con comillas)
    volumes:
      # Bind Mount: edito en VS Code y veo cambios sin hacer docker build
      - ./backend:/app
    depends_on:
      - db                    # Asegura que 'db' arranque antes que la API

  frontend:
    build: ./frontend         # Carpeta donde está el Dockerfile del frontend
    ports:
      - "8080:80"             # "PUERTO_EN_MI_PC : PUERTO_DE_NGINX"
    volumes:
      # Bind Mount: también sirve para frontend en desarrollo
      - ./frontend:/app
    depends_on:
      - backend               # Asegura que 'backend' arranque antes que 'frontend'

# Solo declaro Named Volumes (los Bind Mounts NO van aquí)
volumes:
  postgres_data:
```

:::tip[¿Cuándo vuelvo a correr --build?]
Con los Bind Mounts activos en desarrollo, no hago docker build ante cada cambio de código. Solo vuelvo a correr docker compose up -d --build cuando cambio un Dockerfile o instalo una librería nueva (package.json, composer.json, requirements.txt).
:::

### Comandos para ejecutatarlo

```bash
# Construir imágenes y levantar todo en segundo plano
docker compose up -d --build

# Encender todo cuando ya estaba construido
docker compose up -d

# Probar que el frontend alcanza a la API por la red interna
docker compose exec frontend curl http://backend:5000

# Apagar y borrar contenedores y red (los datos de 'postgres_data' NO se pierden)
docker compose down
```

## 4. ¿Cómo pasarlo a producción y hacerlo más seguro?

- Quito los Bind Mounts (`./backend:/app` y `./frontend:/app`) del `compose.yaml` para que los contenedores corran con el código limpio que empaquetó el `COPY.` El ` COPY . .` del Dockerfile NO se quita.

Dejo el Named Volume (`postgres_data`) para no perder los datos de la base de datos.

Aíslo la API (opcional pero recomendado): le quito `ports:` al servicio backend en compose.yaml para que nadie entre desde fuera al `:5000`, y uso Nginx como puente **(Reverse Proxy)**  dentro del frontend para redirigir `/api/ hacia http://backend:5000/api/:`


``` yaml
# frontend/nginx.default.conf (ejemplo)
server {
    listen 80;
    root /usr/share/nginx/html;
    index index.html;

    # Carga la web normal
    location / {
        try_files $uri$uri/ =404;
    }

    # Todo lo que empiece con /api/ se reenvía al contenedor 'backend'
    location /api/ {
        proxy_pass http://backend:5000/api/;
    }
}
```

:::tip
Resultado: El usuario solo abre http://localhost:8080 y las llamadas a http://localhost:8080/api/... llegan de forma transparente al backend por la red interna.
:::