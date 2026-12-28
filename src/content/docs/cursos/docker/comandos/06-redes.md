---
title: Redes en Docker
description: "Cómo se comunican mis contenedores entre sí, tipos de redes (bridge, host, none), crear redes propias y mapear puertos."
tags:
   - docker
   - comandos
   - seguridad
sidebar:
  order: 6
---

## 1. La idea en un diagrama

Una red en Docker es un **cable virtual** que decide qué contenedores se pueden ver y hablar entre sí. Si dos contenedores están en la misma red, se encuentran usando su **nombre** (sin memorizar IPs).

```mermaid
flowchart LR
  nav["Mi navegador"] -->|http://localhost:8080| api

  subgraph mi_red ["mi_red (bridge)"]
    api["api"] <-->|http://db:5432| db["db"]
  end

  otro["otro_contenedor<br/>(fuera de 'mi_red')"] -.->|"✘ NO puede ver ni tocar a 'db'"| db

  classDef externo fill:#1f2937,stroke:#9ca3af,stroke-width:2px,color:#e2e8f0
  classDef contenedor fill:#1e3a5f,stroke:#3b82f6,stroke-width:2px,color:#e2e8f0
  classDef basedatos fill:#14532d,stroke:#22c55e,stroke-width:2px,color:#e2e8f0
  classDef aislado fill:#450a0a,stroke:#ef4444,stroke-width:2px,color:#e2e8f0

  class nav externo
  class api contenedor
  class db basedatos
  class otro aislado

  style mi_red fill:#0f172a,stroke:#38bdf8,stroke-width:2px,stroke-dasharray: 5 5,color:#e2e8f0
```

### Para qué me sirve en la práctica:

- Hablar por nombre: Mi API se conecta a la base de datos usando db:5432 en lugar de una IP que cambia cada vez que reinicio el contenedor.

- Seguridad básica: Si separo redes, el frontend puede hablar con la API, pero no tocar directamente la base de datos.

## 2. Tipos de red (Drivers) y cuándo uso cada uno

| Tipo | ¿Cómo funciona?  | ¿Cuándo lo uso? |
| :--- | :--- | :--- |
| **`bridge`** *(default)* | Crea una red privada dentro de mi PC. Los contenedores hablan entre sí y solo sale al exterior lo que yo abra con `-p`. | El 90% de las veces en desarrollo local. |
| **`host`** | El contenedor se agarra directamente la red de mi PC (sin aislar puertos). | Casi nunca en local; solo si necesito máximo rendimiento de red. |
| **`none`** | Lo deja totalmente sin internet ni red. | Para pruebas aisladas donde no quiero que nada entre ni salga. |
| **`overlay`** | Conecta contenedores que están en computadoras/servidores distintos. | Cuando ya use Docker Swarm o clústeres. |
| **`macvlan` / `ipvlan`** | Le da al contenedor una IP o MAC propia de mi router físico. | Casos avanzados donde necesito que parezca otra PC en la red. |

:::caution[Ojo con bridge por defecto vs. crear mi propia red]
Si no especifico una red, Docker usa la red `bridge` por defecto, pero ahí los contenedores **no se resuelven por nombre**. Si creo mi propia red (`docker network create mi_red`), **sí puedes llamarlos por su `--name`**.
:::

## 3. Comandos del día a día (docker network)
```bash
# Crear una red personalizada (tipo bridge por defecto)
docker network create mi_red

# Crear una red indicando el tipo de driver a mano
docker network create --driver bridge red_backend

# Ver todas las redes que tengo creadas
docker network ls

# Ver qué contenedores están metidos en una red y sus IPs (JSON)
docker network inspect mi_red

# Meter un contenedor que YA está corriendo a mi red
docker network connect mi_red nombre_contenedor

# Sacar un contenedor de una red
docker network disconnect mi_red nombre_contenedor

# Borrar una red (solo deja si no tiene contenedores conectados)
docker network rm mi_red

# Limpiar todas las redes que nadie está usando
docker network prune
```

## 4. Conectar contenedores y abrir puertos (--network y -p)
Conectar un contenedor al momento de crearlo

```bash
# --network mi_red mete al contenedor 'api' directo en mi red
docker run -d --name api --network mi_red -p 8080:5000 api-backend:1.0
```

### Entender bien el -p (IP y puertos)

```bash
La regla siempre es: -p [IP_DE_MI_PC:]PUERTO_EN_MI_PC:PUERTO_DEL_CONTENEDOR[/PROTOCOLO]
```

```bash
# Abre el puerto 8080 en toda mi PC (y si alguien está en mi Wi-Fi podría entrar)
docker run -d -p 8080:80 nginx

# SOLO yo puedo entrar desde mi navegador (localhost). Nadie más en mi red Wi-Fi.
docker run -d -p 127.0.0.1:8080:80 nginx

# Especificar una IP concreta de mi PC y usar UDP en lugar de TCP
docker run -d -p 192.168.1.100:8080:80/udp mi_servicio

# Abrir el mismo puerto tanto para TCP como para UDP
docker run -d -p 8080:80/tcp -p 8080:80/udp mi_servicio
```

:::note[Aclaración rápida sobre -p 127.0.0.1:8080:80:]
Esto NO le cambia la IP interna al contenedor dentro de Docker. Solo le dice a mi PC en qué dirección escuchar el puerto 8080. Usar 127.0.0.1 es más seguro porque bloquea accesos desde otros equipos de la misma red.
:::

## 5. Ver la IP y red de un contenedor
```bash
# Suelta un JSON largo; la parte que importa es 'NetworkSettings' (IPAddress, Ports, Networks)
docker inspect nombre_contenedor
```

