---
title: ¿Qué es Docker y cómo funciona?
description: Conceptos clave, diferencia entre imagen y contenedor, y flujo fundamental de trabajo.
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

```text
  [ Dockerfile ]   ──( docker build )──▶   [ Imagen ]   ──( docker run )──▶   [ Contenedor ]
    (La receta)                           (El molde)                         (App corriendo)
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
