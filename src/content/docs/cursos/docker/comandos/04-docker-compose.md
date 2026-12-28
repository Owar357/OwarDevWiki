---
title: Docker Compose (Uso diario)
description: "Conceptos clave, gestión multicontenedor(servicios, redes, vólumenes, variables y secrets) y comandos esenciales desde docker-compose.yml."
tags:
   - docker
   - comandos
   - despliegue
sidebar:
  order: 4
---

## 1.¿Qué es Docker Compose y qué problemas resuelve?

Al escala un proyecto a múltiples contenedores (6,10 o más ), gestionarlos manualmente con `docker run` genera problemas operativos:

- Dificultad para recordar la función, nombre y puerto de cada contenedor.
- Conflictos de puertos en el host.
- Mala práctica de sobrecargar un solo contenedor monolítico con múltiples servicios (base de datos + backend + frontend), rompiendo la filosofía de contenedores ligeros y de una sola responsabilidad.

**Docker Compose** (Incluido por defecto al instalar Docker) permite definir, configurar y levantar todo un entorno multicontendor desde un único archivo declarativo

### Capacidades principales

| Capacidad | Función técnica |
| :--- | :--- |
| **Servicios** | Define cada contenedor de forma independiente (imagen o `build`, puertos, dependencias). |
| **Redes internas** | Conecta los contenedores entre sí sin exponer todo al host. |
| **Volúmenes** | Garantiza persistencia de datos (ej. bases de datos) entre reinicios o actualizaciones. |
| **Variables de entorno** | Parametriza la aplicación sin modificar ni reconstruir las imágenes. |
| **Secrets** | Inyecta contraseñas, tokens o certificados desde archivos locales en tiempo de ejecución sin exponerlos en el repositorio ni en variables de entorno tradicionales. |

:::tip[Camino hacia orquestación avanzada]
Dominar el formato YAML y los conceptos de Docker Compose es el paso previo ideal antes de avanzar hacia orquestadores productivos como **Docker Swarm** o **Kubernetes**.
:::

---

## 2.Comandos pricipales

Cuando un proyecto define varios servicios (por ejemplo, Backend + Base de datos + Redis) en un archivo `docker-compose.yml`:

| Comando | Función técnica |
| :--- | :--- |
| `docker compose up -d` | Levanta todos los servicios en segundo plano. Añadir `--build` si se modificó un `Dockerfile`. |
| `docker compose down` | Detiene y elimina los contenedores y redes creados por Compose. |
| `docker compose ps` | Lista el estado de los servicios del proyecto actual. |
| `docker compose logs -f` | Muestra y sigue los logs unificados en tiempo real (o de un servicio específico: `docker compose logs -f <servicio>`). |
| `docker compose exec <servicio> sh` | Ejecuta un comando puntual o abre una terminal dentro de un servicio activo. |

### Ejemplos de uso diario

```bash
# Levantar todos los servicios en segundo plano (reconstruyendo imágenes 
# si hubo cambios)
docker compose up -d --build

# Ver el estado de los servicios en ejecución del proyecto actual
docker compose ps

# Monitorear logs unificados en tiempo real
docker compose logs -f

# Monitorear logs de un solo servicio
docker compose logs -f nombre_servicio

# Ejecutar un comando puntual dentro de un servicio activo
docker compose exec nombre_servicio sh

# Detener y eliminar contenedores y redes (conservando volúmenes)
docker compose down
```
:::caution[Conservación de datos]
docker compose down mantiene intactos los volúmenes de base de datos. Solo si se añade -v (docker compose down -v) se borrarán los volúmenes asociados.
:::