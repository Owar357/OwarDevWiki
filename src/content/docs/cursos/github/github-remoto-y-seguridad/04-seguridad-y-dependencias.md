---
title: Seguridad, Dependabot y Code Scanning
description: "Automatización de parches con Dependabot en Laravel/.NET/npm, detección de secretos expuestos y análisis estático con CodeQL."
tags:
 - github
 - seguridad
sidebar:
  order: 4
---

## 1. Dependabot (Actualización automática de dependencias)

**Dependabot** es el bot nativo de GitHub que audita los manifiestos de dependencias del proyecto, notifica vulnerabilidades y genera **Pull Requests automáticos** con la versión corregida, sin modificar el código sin aprobación previa.

### Activación en GitHub
1. Acceder al repositorio en GitHub: **Settings → Code security and analysis**.
2. Habilitar en secuencia:
   * **Dependabot alerts:** Notifica paquetes con vulnerabilidades conocidas.
   * **Dependabot security updates:** Crea Pull Requests automáticos con parches de seguridad.
   * **Grouped security updates:** Agrupa múltiples parches relacionados en un único Pull Request.
   * **Dependabot version updates:** Genera automáticamente el archivo `.github/dependabot.yml` para monitorear versiones nuevas de forma periódica.

### Configuración de `.github/dependabot.yml`
El ecosistema varía según el gestor de paquetes del proyecto (`composer` para PHP/Laravel, `nuget` para .NET/C#, `npm` para Frontend):

```yaml
version: 2
updates:
  # Monitoreo de dependencias PHP/Laravel (composer.json)
  - package-ecosystem: "composer"
    directory: "/"
    schedule:
      interval: "weekly"

  # Monitoreo de dependencias JavaScript/Frontend (package.json)
  - package-ecosystem: "npm"
    directory: "/"
    schedule:
      interval: "weekly"
```

:::caution[Sincronización tras activar]
Dado que GitHub crea `.github/dependabot.yml` directamente en el repositorio remoto, se debe ejecutar `git pull` en local antes de realizar cualquier `git push` posterior.
:::

---

## 2. Secret Scanning y Code Scanning (CodeQL)

Actúan como **segunda línea de defensa** frente a errores humanos (como escribir credenciales directamente en el código fuente en lugar de usar `.env`).

| Herramienta | Función principal | Disponibilidad y límites |
| :--- | :--- | :--- |
| **Secret Scanning** | Escanea commits buscando tokens, llaves de API (AWS, Stripe, Twilio) o cadenas de conexión expuestas. | Activo por defecto en repositorios públicos. Solo detecta patrones de proveedores conocidos; credenciales con nombres genéricos pueden pasar inadvertidas. |
| **Code Scanning (CodeQL)** | Realiza análisis estático automático tras cada `push` para detectar vulnerabilidades en el código fuente (inyección SQL, XSS, etc.). | Disponible gratuitamente en repositorios públicos (*Settings → Code security and analysis → CodeQL analysis*). |

---

## 3. Protocolo ante una filtración de credenciales

Si *Secret Scanning* alerta sobre una credencial subida en un commit:

1. **Rotar e invalidar la credencial** inmediatamente en el panel del proveedor externo (AWS, Stripe, base de datos, etc.).
2. **Extraer el valor del código** y trasladarlo a un archivo `.env` excluido en `.gitignore`.
3. **Registrar el cambio limpio** mediante un nuevo commit.

:::danger[Por qué es obligatorio rotar la llave]
Eliminar la línea de código en un commit nuevo **no borra el secreto del historial de Git**; la llave sigue siendo visible al inspeccionar commits anteriores, por lo que revocarla en el servicio de origen es indispensable.
:::
