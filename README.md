# TikTok Viewer

Proyecto con dos partes:

- **Web clásica:** GitHub Pages sirve `index.html`, `styles.css` y `app.js`.
- **App para ChatGPT:** servidor MCP con widget integrado en `server.ts` y `public/tiktok-widget.html`.

## Web clásica (GitHub Pages)

1. En GitHub, entra en **Settings → Pages**.
2. Selecciona **Deploy from a branch**.
3. Elige `main` y `/(root)`, y guarda.
4. Abre la URL de GitHub Pages cuando termine el despliegue.

## App de ChatGPT (MCP)

El servidor MCP debe estar publicado en un servicio que ejecute Node.js. **GitHub Pages no puede ejecutar este servidor**.

### Publicar desde el teléfono con Render

1. Entra en [Render](https://render.com/) e inicia sesión.
2. Elige **New → Blueprint** y conecta este repositorio de GitHub.
3. Render leerá `render.yaml`, instalará las dependencias y arrancará el servidor.
4. Cuando termine, copia el dominio HTTPS que Render asigne. La dirección MCP será ese dominio seguido de `/mcp`, por ejemplo: `https://TU-SERVICIO.onrender.com/mcp`.

### Conectar en ChatGPT

1. Abre ChatGPT y entra en **Settings → Apps & Connectors → Advanced settings**.
2. Activa **Developer mode**, si está disponible en tu cuenta.
3. Vuelve a Apps y crea una app personalizada usando la URL HTTPS terminada en `/mcp`.
4. Guarda y prueba la herramienta **Abrir video de TikTok** con un enlace completo de un video público.

Los nombres de los menús pueden variar según la versión de ChatGPT. La disponibilidad de apps personalizadas depende de la cuenta y sus controles.

## Límites

- Usa enlaces completos de videos públicos con formato `https://www.tiktok.com/@usuario/video/ID`.
- Los enlaces cortos `vm.tiktok.com` y `vt.tiktok.com` no se expanden automáticamente.
- El reproductor oficial de TikTok puede bloquear videos privados, eliminados o no disponibles.
- Esta app no descarga ni almacena videos y no permite saltarse restricciones de TikTok.

## Documentación

- [Guía oficial para crear apps MCP para ChatGPT](https://developers.openai.com/plugins/build/app-quickstart)
- [TikTok Embed Player](https://developers.tiktok.com/docs/en/embed-player)
