---
title: ¿Qué es Docker y cómo funciona?
tags:
  - docker
  - basico
description: Conceptos clave, diferencia entre imagen y contenedor, y flujo fundamental de trabajo, BuildKit y comparativa con git y gestores de paquetes
sidebar:
  order: 1
---

## 1. Definición general

**Docker** es una plataforma de virtualización a nivel de sistema operativo que empaqueta una aplicación junto con todas sus dependencias (código, librerías, servidor web, variables de entorno) dentro de una unidad aislada llamada **contenedor**.

* **Problema que resuelve:** Elimina las incompatibilidades entre entornos (*"en local funciona, en producción falla"*). Si un contenedor opera correctamente en desarrollo, ejecutará de forma idéntica en cualquier servidor.
* **Aislamiento del sistema anfitrión:** Permite desplegar bases de datos (MySQL, PostgreSQL) o servidores (Nginx) sin instalar servicios directamente en el sistema operativo principal ni generar conflictos de configuración.

---

## 2. Los 3 componentes fundamentales

El ciclo de trabajo en Docker se articula alrededor de tres elementos:

```mermaid
flowchart LR
  A["Dockerfile<br/>(La receta)"] -->|docker build| B["Imagen<br/>(El molde)"]
  B -->|docker run| C["Contenedor<br/>(App corriendo)"]

  classDef dockerfile fill:#451a03,stroke:#f59e0b,stroke-width:2px,color:#e2e8f0
  classDef imagen fill:#2e1065,stroke:#8b5cf6,stroke-width:2px,color:#e2e8f0
  classDef contenedor fill:#1e3a5f,stroke:#3b82f6,stroke-width:2px,color:#e2e8f0

  class A dockerfile
  class B imagen
  class C contenedor
```

| Componente | Función técnica | Analogía |
| :--- | :--- | :--- |
| **`Dockerfile`** | Archivo de texto con las instrucciones secuenciales para construir el entorno. | La receta de cocina. |
| **Imagen** | Paquete inmutable y de solo lectura generado a partir del `Dockerfile`. | Un instalador o una clase en POO. |
| **Contenedor** | Instancia viva y en ejecución de una imagen. Se pueden desplegar múltiples contenedores desde una misma imagen. | Un programa abierto o un objeto instanciado. |

---

## 3. Docker vs. Máquina Virtual (VM)

La diferencia principal radica en el nivel de virtualización y el consumo de recursos:

* **Máquina Virtual:** Emula el hardware completo e instala un **sistema operativo independiente** por cada instancia (ocupa varios GB y tarda minutos en iniciar).
* **Docker:** Comparte el núcleo (*kernel*) del sistema operativo anfitrión y aísla únicamente los procesos y el sistema de archivos de la aplicación (ocupa MB y arranca en **segundos**).

---

## 4. Docker Hub

Es el registro oficial en la nube (`https://docker.com`) donde se alojan imágenes públicas y privadas. Permite descargar imágenes oficiales listas para producción (como `nginx`, `node`, `python`, `postgres`) o almacenar imágenes personalizadas para compartirlas con otros entornos.

---

## 5. Conceptos Internos Clave 

Comparativa: Docker vs. GIT vs. Gestores de Paquetes

| Herramienta | Responsabilidad principal |
| --- | --- |
| Git / GitHub | Controla versiones del código fuente. |
| Gestores de paquetes (npm, Composer, pip, Conda) | Resuelven librerías y dependencias dentro de un lenguaje o entorno virtual. |
| Docker | Empaqueta código, dependencias y sistema operativo en una imagen portable e inmutable. |

:::note[BuildKit: ¿Por qué cambia el IMAGE ID con el mismo Dockerfile?]
En versiones modernas de Docker, el motor BuildKit sella cada construcción con la marca de tiempo (CreatedAt). Aunque todas las capas provengan de la caché (CACHED), el hash SHA-256 de la configuración cambia y genera un IMAGE ID distinto.

Esto no duplica espacio en disco: las imágenes siguen compartiendo las mismas capas físicas. Para confirmarlo, ejecutar:

Bash
docker inspect <IMAGE_ID>
y comparar el campo "Created".
:::

:::tip[Etiquetas (tags) vs. Copias físicas]
Ejecutar docker image tag no clona ni duplica una imagen en disco; crea un alias que apunta al mismo IMAGE ID y a las mismas capas subyacentes.
:::