---
title: Instalación en Windows (Docker Desktop + WSL2)
description: Configuración de Docker Desktop integrado con Ubuntu en WSL2 para operar desde un entorno Linux nativo.
tags:
   - docker
   - basico
sidebar:
  order: 2
---

## Contexto

Docker en Windows opera mediante dos componentes principales:

* **Docker Desktop:** Interfaz gráfica y motor principal encargado de gestionar los contenedores.
* **WSL2 + Ubuntu:** Subsistema Linux que permite ejecutar Docker desde una consola real, replicando entornos de producción.

---

## Paso 1 — Verificar Docker Desktop en Windows

Si aún no está instalado, se debe descargar e instalar desde el sitio oficial según el sistema operativo. Posteriormente, se abre **CMD o PowerShell** y se verifica la instalación:

```powershell
docker --version
# Resultado esperado: Docker version 29.x.x, build ...
```

Se comprueba que el motor levante contenedores correctamente:

```powershell
docker run hello-world
# Resultado esperado: Hello from Docker!
```

---

## Paso 2 — Consultar distribuciones WSL instaladas

En PowerShell, se revisan los entornos Linux registrados en el sistema:

```powershell
wsl --list --verbose
```

:::note
En una instalación inicial, normalmente solo aparece `docker-desktop` y aún no figura Ubuntu en la lista.
:::

---

## Paso 3 — Instalar Ubuntu en WSL2

Se instala la distribución de Ubuntu ejecutando en PowerShell:

```powershell
wsl --install -d Ubuntu
```

Durante la configuración inicial el asistente solicita:
1. **Usuario de Linux:** Definir un nombre de usuario (ej. `owar`).
2. **Contraseña:** Establecer una clave para `sudo` (puede diferir de la clave de Windows).
3. **Métricas de Canonical:** Responder `n`.

---

## Paso 4 — Integrar Docker Desktop con Ubuntu

Se vinculan ambos entornos para habilitar los comandos de Docker dentro de Linux:

1. Abrir **Docker Desktop**.
2. Acceder a ⚙️ **Settings** (esquina superior derecha).
3. Navegar a **Resources → WSL Integration**.
4. Activar el interruptor (*toggle*) correspondiente a **Ubuntu**.
5. Hacer clic en **Apply & Restart**.

---

## Paso 5 — Asignar permisos de Docker al usuario Linux

Se abre una terminal seleccionando el perfil de **Ubuntu** y se añade el usuario al grupo `docker` para ejecutar comandos sin requerir `sudo`:

```bash
sudo usermod -aG docker \$USER
```

:::caution[Reinicio de sesión]
Es necesario **cerrar y volver a abrir** la terminal de Ubuntu para que los permisos del grupo surtan efecto.
:::

---

## Paso 6 — Verificación final en Ubuntu

Dentro de la terminal de Ubuntu, se ejecuta la prueba de funcionamiento:

```bash
docker run hello-world
```

Si la consola devuelve **`Hello from Docker! This message shows that your installation appears to be working correctly.`**, Docker queda operativo desde Ubuntu igual que en un servidor Linux nativo.
