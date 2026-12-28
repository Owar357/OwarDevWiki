---
title: Gestión de contenedores
description: "Ejecución (docker run),múltiples instancias, ciclo de vida, mapeo de puertos, eliminación, monitoreos(stats), inspección (inspect) y acceso interno (exec)."
tags:
   - docker
   - comandos
sidebar:
  order: 3
---

## 1. Crear y ejecutar un contenedor (`docker run`)

Transforma una imagen en una instancia en ejecución:

```bash
docker run -it --rm -d -p 8080:80 --name web sitio_web:latest
```

### Flags principales

| Flag | Función técnica |
| --- | --- |
| `-i/-t (-it)` | Habilita la entrada interactiva y asigna una terminal virtual(pseudo-TTY). |
| `-d` | *Detached*: ejecuta en segundo plano y libera la consola. |
| `-p 8080:80` | Mapea puertos (`PUERTO_HOST : PUERTO_CONTENEDOR`). |
| `--name app-1` | Asigna un identificador legible al contenedor. |
| `--rm` | Elimina el contenedor automáticamente al detenerse (útil para pruebas). |
| `-e VAR=valor` | Inyecta variables de entorno al contenedor. |
| `-v vol:/ruta` | Monta un volumen persistente para conservar datos. |

:::note[Comportamiento de la bandera --rm]

- No elimina el contenedor al momento de crearlo, sino cuando el proceso principal finaliza o se ejecuta `docker stop`.

- Mientras esté activo, no se puede crear otro contenedor con el mismo `--name`, ya que los nombres deben ser únicos en todo momento.

- Al detenerse con `--rm` , desaparece también de `docker ps -a` y no puede volver a iniciarse con `docker start`.
:::


### Ejecutar múltiples instancias de una misma imagen

Una sola imagen puede instanciarse en varios contendores independientes. El puerto interno
del contenedor permanece igual(el que escucha la aplicación); lo que debe cambiar entre instancias
es el **puerto del host** y el ``--name``.

```bash 
# Instancia 1: host 8080 -> contenedor 80
docker run -d -p 8080:80 --name app-8080 nombre_imagen:1.0

# Instancia 2: host 8081 -> contenedor 80
docker run -d -p 8081:80 --name app-8081 nombre_imagen:1.0
```

### Caso práctico: levantar PostgreSQL persistente

```bash
docker run --name mi-postgres -e POSTGRES_PASSWORD=secreto 
-p 5432:5432 -v postgres_data:/var/lib/postgresql/data -d postgres:16
```

## 2. Listado, tamaño y ciclo de vida 

```bash
# Listar únicamente contenedores activos
docker ps

#Listar todos los contenedores (activos y detenidos)
docker ps -a

#Mostrar el tamaño en disco del contenedor
docker ps --size
```

| Columna / Flag | Descripción técnica |
| --- | --- |
| `CONTAINER ID` | Identificador único de la instancia del contenedor. |
| `IMAGE` | Imagen base desde la cual se creó el contenedor. |
| `STATUS` | Estado actual (`Up` cuando está en ejecución). |
| `PORTS` | Mapeo entre el puerto del host y el puerto interno del contenedor. |
| `NAMES` | Alias único asignado al contenedor. |
| `--size` | Muestra dos valores: el tamaño escribible (cambios propios del contenedor) y el tamaño virtual (peso de la imagen base compartida entre instancias). |

### Iniciar, detener, pausar o reiniciar un contenedor existente
```bash
docker start nombre-o-id
docker stop nombre-o-id
docker restart nombre-o-id

#Detener inmediatamente enviando una señal de terminación
docker kill nombre-o-id

#Pausar o reanudar todos los procesos del contenedor
docker pause nombre-o-id
docker unpause nombre-o-id
```
:::tip[Diferencia entre `docker stop` y `docker rm`]
`docker stop` únicamente detiene la ejecución; el contenedor sigue existiendo (visible en docker `ps -a`) y puede reactivarse con `docker start`, salvo que haya sido creado con `--rm`.
:::

## 3. Detención y eliminación de contenedores

Docker no permite eliminar una imagen mientras exista un contenedor (en ejecución o detenido) que dependa de ella.

```bash
# Consultar ID o nombre del contenedor activo
docker ps -a

# Detener el contenedor
docker stop <ID_CONTENEDOR>

# Eliminar el contenedor detenido
docker rm <ID_CONTENEDOR>

# Atajo: detener y eliminar un contenedor activo en un solo paso
docker rm -f <ID_CONTENEDOR>
```

### Diferencia entre `docker rm` y `docker rmi`

| Comando | Recurso que elimina | Comportamiento técnico |
| --- | --- | --- |
| `docker rm <CONTENEDOR>` | Contenedores | Elimina la instancia del contenedor sin afectar la imagen base. |
| `docker rm -f <CONTENEDOR>` | Contenedores | Detiene a la fuerza un contenedor en ejecución y lo elimina en un solo paso. |
| `docker rmi <IMAGEN>` | Imágenes / Etiquetas | Elimina la imagen o etiqueta siempre que no esté en uso por un contenedor. |

## 4. Monitoreo de recursos

Permite supervirsar en tiempo real el consumo de CPU, memoria RAM, entrada/salida de red y disco
de los contenedores activos(equivalente a la pestaña Stats en Docker Dekstop).

```bash
# Monitorear todos los contenedores activos  en tiempo real 
docker stats

# Monitorear únicamente un contenedor específico
docker stats <NOMBRE_O_ID>
```

## 5.Depuración, inspección y exploración interna

Logs, consola interactiva y sobreescritura del comando inicial 

```bash

# Consultar logs en consola (-f mantiene la salida en tiempo real)
docker logs nombre-o-id
docker logs -f nombre-o-id

# Conectarse a un contenedor YA en ejecución (sin detener el servicio principal)
docker exec -it nombre-o-id bash

# Alternativa para imágenes basadas en Alpine (sin bash)
docker exec -it nombre-o-id sh

# Conectar la terminal local a la salida principal del contenedor activo
docker attach nombre-o-id

# Iniciar un contenedor nuevo sobrescribiendo su comando inicial para explorar Linux
docker run -it --rm ubuntu /bin/bash
docker run -it --rm alpine sh

# Iniciar un contenedor interactivo en segundo plano (salir con exit no lo detiene)
docker run -dit --name mi_linux ubuntu:latest bash

```

:::caution[Sobrescribir el comando con docker run -it imagen sh]
Pasar /bin/bash o sh al final de docker run reemplaza el proceso principal de la imagen (por ejemplo, el servidor web Nginx deja de iniciarse). Para explorar un contenedor en marcha sin interrumpir su servicio, usar siempre docker exec -it.
:::

### ¿Cuándo usar cada comando de exploración? (Casos reales)

| Comando | Para qué sirve en la práctica | Ejemplo real de cuándo lo usas |
| --- | --- | --- |
| **`docker logs -f`** | Leer la salida y errores de la aplicación sin entrar al contenedor. | La API devuelve error `500` o el contenedor se apaga solo y necesitas ver la excepción exacta. |
| **`docker exec -it <cont> sh/bash`** | Entrar a un contenedor **que ya está corriendo** sin detener el servicio. | Revisar si un archivo se copió bien, verificar un permiso, correr una migración (`php artisan migrate`) o probar `curl` desde adentro. |
| **`docker run -it --rm <img/> sh/bash`** | Abrir un entorno Linux limpio y desechable (apaga el servicio normal de la imagen). | Probar comandos de Linux, verificar qué librerías trae una imagen base o depurar una imagen que ni siquiera arranca. |
| **`docker attach <cont>`** | Enganchar tu terminal directamente a la salida principal del contenedor activo. | Casi no se usa en APIs/servidores porque al presionar `Ctrl + C` **detienes el contenedor**; para ver salida es más seguro `docker logs -f`. |
| **`docker inspect <cont>`** | Consultar la radiografía técnica completa del contenedor en JSON. | Averiguar la IP interna del contenedor, confirmar si un volumen quedó bien montado o revisar las variables de entorno cargadas. |
| **`docker-entrypoint.sh`** *(archivo interno)* | Script de preparación que algunas imágenes oficiales corren antes de levantar la app. | No lo creas tú normalmente; solo lo revisas si una imagen oficial falla **antes** de iniciar tu aplicación (por ejemplo, permisos o variables faltantes). |

La regla práctica más corta para no confundirse:

- ¿Falló la app? → docker logs -f

- ¿Necesitas meterte a revisar o correr algo adentro? → docker exec -it

- ¿Necesitas ver configuración de red, IP o volúmenes? → docker inspect

- ¿Quieres un Linux rápido para probar algo y borrarlo al salir? → docker run -it --rm

### Qué es `docker-entrypoint.sh` y la columna `COMMAND`

Al ejecutar `docker ps`, la columna **`COMMAND`** muestra qué programa mantiene vivo al contenedor. En imágenes oficiales (como Nginx o PostgreSQL), suele aparecer un script intermediario llamado **`docker-entrypoint.sh`** en lugar del programa directo.

Es un archivo de **preparación previa** que Docker ejecuta automáticamente **antes** de encender el servicio principal:

1. **Leer variables de entorno** (por ejemplo, `POSTGRES_PASSWORD` para crear el usuario inicial).
2. **Crear carpetas, archivos o bases de datos** si es la primera vez que arranca el contenedor.
3. **Ajustar permisos** de seguridad y, una vez todo está listo, **arrancar el servidor** (Nginx, PostgreSQL, etc.).

Si este script falla (por ejemplo, falta una contraseña obligatoria o un archivo tiene permisos incorrectos), **el contenedor se apaga al instante**.

* **¿Cuándo te importa revisarlo?** Solo cuando un contenedor oficial falla **antes** de arrancar tu aplicación y necesitas ver qué configuración previa está exigiendo.
* **No todas las imágenes lo tienen:** Una imagen propia hecha con un `Dockerfile` básico suele mostrar directamente el `CMD` (ej. `python -m flask run`).

```bash
# Leer el contenido del script dentro de un contenedor activo (si existe)
docker exec -it nombre-o-id sh -c "cat /docker-entrypoint.sh"
```

### Inspección avanzada (`docker inspect`)
Devuelve un documento JSON con la configuración completa de bajo nivel del contenedor o imagen.

```bash
# Mostrar configuración completa en formato JSON
docker inspect nombre-o-id
```

| Sección JSON | Información clave |
| --- | --- |
| `Id` | Identificador criptográfico completo del contenedor. |
| `State` | Estado actual (`running`, `exited`), código de salida y marcas de tiempo. |
| `Config` | Variables de entorno (`Env`), comando de inicio (`Cmd`, `Entrypoint`) y metadatos de la imagen. |
| `NetworkSettings` | Dirección IP interna, gateway, redes conectadas y puertos expuestos. |
| `Mounts` | Volúmenes y *bind mounts* acoplados al contenedor. |