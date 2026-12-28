---
title: Autenticación (SSH / PAT) y sincronización remota
description: "Configuración de llaves SSH en Windows, Linux y macOS, Personal Access Tokens y comandos push, fetch y pull."
tags:
 - github
 - git
 - seguridad
sidebar:
  order: 1
---

## 1. Autenticación mediante SSH

**SSH (*Secure Shell*)** autentica el equipo local frente a GitHub mediante criptografía asimétrica, eliminando la necesidad de introducir credenciales en cada operación remota.

### Requisitos previos por sistema
* **Windows:** Requiere utilizar Git Bash o tener configurado **WSL2** (Ubuntu).
* **Linux y macOS:** Incluyen OpenSSH instalado de forma nativa.

### Generación y registro de llaves
1. **Generar el par de llaves** en la terminal (cifrado moderno Ed25519):
   ```bash
   ssh-keygen -t ed25519 -C "correo@ejemplo.com"
   ```
   *(Aceptar la ruta por defecto `~/.ssh/id_ed25519` y definir una frase de paso opcional).*

2. **Iniciar el agente SSH y cargar la llave privada:**
   ```bash
   eval "\$(ssh-agent -s)"
   ssh-add ~/.ssh/id_ed25519
   ```
   :::note[Configuración adicional en macOS]
   En macOS, añadir al archivo `~/.ssh/config`:
   ```text
   Host github.com
     AddKeysToAgent yes
     UseKeychain yes
     IdentityFile ~/.ssh/id_ed25519
   ```
   Luego ejecutar `ssh-add --apple-use-keychain ~/.ssh/id_ed25519` para integrarla con el Keychain del sistema.
   :::

3. **Vincular la llave pública en GitHub:**
   Copiar el contenido exacto de `~/.ssh/id_ed25519.pub` y pegarlo en GitHub: **Settings → SSH and GPG keys → New SSH key**.

4. **Verificar conexión y clonar:**
   ```bash
   ssh -T git@github.com
   git clone git@github.com:usuario/repositorio.git
   ```

:::danger[Seguridad de llaves]
La **llave privada** (`id_ed25519`) nunca debe compartirse ni subirse a repositorios. Si se formatea o cambia de equipo, se debe generar un par de llaves nuevo.
:::

---

## 2. Personal Access Tokens (PAT)

Los **PAT** son credenciales temporales con permisos acotados que sustituyen a la contraseña al operar por HTTPS, scripts de automatización o colaboración puntual.

| Tipo de Token | Alcance y características | Recomendación |
| :--- | :--- | :--- |
| **Token Clásico** | Permisos amplios por categorías (*scopes*). Si se marca `repo`, otorga acceso a **todos** los repositorios de la cuenta. | Evitar en colaboración externa; definir siempre fecha de expiración. |
| **Fine-grained Token** | Acceso granular restringido a **repositorios específicos** y acciones concretas (máximo 90 días por defecto). | **Estándar recomendado** por seguridad y principio de mínimo privilegio. |

* **Ruta de creación:** *Perfil → Settings → Developer settings → Personal access tokens*.
* **Uso en clonación HTTPS:**
  ```bash
  git clone https://<TOKEN>@https://github.com
  ```
  *(Nota: Con **Git Credential Manager** activo, el sistema almacena el token de forma segura tras el primer ingreso).*

---

## 3. Sincronización con el repositorio remoto

### Enviar cambios (`git push`)
```bash
git push -u origin main
```
* **`-u` (`--set-upstream`):** Vincula la rama local con la remota `origin/main`, permitiendo usar simplemente `git push` o `git pull` en futuras ejecuciones.

### Inspeccionar antes de integrar (`git fetch` + `merge`)
A diferencia de `git pull` (que descarga y fusiona de golpe), `git fetch` descarga los cambios remotos sin alterar los archivos locales, permitiendo revisarlos primero:

```bash
git fetch origin develop             # 1. Descarga cambios remotos (con espacio)
git diff HEAD origin/develop         # 2. Compara diferencias de código (con barra /)
git log HEAD..origin/develop         # 3. Lista los commits nuevos entrantes
git merge origin/develop             # 4. Fusiona los cambios tras verificar
```

* **Atajo directo (`git pull`):** Ejecuta `fetch` + `merge` en un solo comando (`git pull origin develop`).
* **Integración lineal (`git rebase origin/main`):** Reaplica los commits locales encima de los remotos *(aplicable únicamente en ramas locales propias que aún no han sido publicadas al equipo)*.
