---
title: GitHub Pages, Codespaces y Pro Tips
description: "Despliegue gratuito de sitios estáticos con GitHub Pages, dominios personalizados, entornos Codespaces y atajos de productividad."
tags:
 - github
 - despliegue
 - 
sidebar:
  order: 3
---

## 1. GitHub Pages (Alojamiento web gratuito)

**GitHub Pages** permite publicar sitios web estáticos (HTML, CSS, JavaScript o generadores como Astro, Jekyll y Vite) directamente desde un repositorio sin contratar servidores externos.

### Tipos de publicación
* **Sitio personal o de organización:** El repositorio debe ser público y nombrarse exactamente con el formato `<usuario>.github.io`.
* **Sitio de proyecto:** Puede activarse en cualquier repositorio desde **Settings → Pages**, eligiendo entre desplegar desde una rama (`main` / carpeta raíz o `/docs`) o mediante un flujo de **GitHub Actions**.

### Dominio personalizado (*Custom Domain*)
En **Settings → Pages → Custom domain** es posible vincular un dominio propio (ej. `ejemplo.com`) configurando los registros DNS (`A` o `CNAME`) hacia los servidores de GitHub, activando automáticamente el certificado HTTPS.

---

## 2. GitHub Codespaces (Concepto general)

**GitHub Codespaces** es un entorno de desarrollo completo ejecutado en la nube (basado en contenedores Docker y Visual Studio Code web o de escritorio). Permite compilar, ejecutar servidores y depurar código directamente desde el navegador sin instalar dependencias en el equipo local.

---

## 3. Pro Tips de productividad en GitHub

| Atajo / Truco | Acción técnica |
| :--- | :--- |
| **Tecla `.` (punto)** | Abre el editor web ligero (`github.dev`) dentro de cualquier repositorio o Pull Request para editar archivos sin clonar. |
| **Menú árbol (`☰`)** | Despliega el explorador lateral de carpetas en la vista de código para navegar rápidamente por proyectos extensos. |
| **Enlace permanente (*Permalink*)** | Hacer clic en el número de línea de un archivo → **Copy permalink** genera una URL fija vinculada al commit exacto. |
| **Inspección rápida de PRs (`.diff` / `.patch`)** | Añadir `.diff` o `.patch` al final de la URL de un Pull Request (ej. `/pull/1.diff`) muestra las diferencias en texto plano. |
| **Menciones (`@usuario`)** | Notifica directamente a un colaborador dentro de comentarios en Issues, Pull Requests o commits. |
| **Formato de teclas en Markdown** | Envolver combinaciones entre comillas invertidas (`` `Ctrl + S` ``) o etiquetas `<kbd>Ctrl</kbd>` mejora la legibilidad en guías técnicas. |
