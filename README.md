# TikTok Viewer

Pequeña aplicación web para reproducir videos públicos de TikTok mediante el **Embed Player oficial**.

## Funciones

- Campo para pegar el enlace de un video.
- Validación básica del dominio y del ID del video.
- Reproductor oficial de TikTok dentro de la página.
- Diseño adaptable a teléfonos y computadoras.
- No descarga, copia ni almacena videos.

## Ejecutar

Abre `index.html` en un navegador o publica el repositorio con GitHub Pages:

1. En GitHub, entra en **Settings → Pages**.
2. En **Build and deployment**, selecciona **Deploy from a branch**.
3. Selecciona la rama `main` y la carpeta `/ (root)`.
4. Guarda y espera a que GitHub Pages publique el sitio.

## Límites

- Se necesitan enlaces completos a videos públicos con formato `https://www.tiktok.com/@usuario/video/ID`.
- Los enlaces cortos `vm.tiktok.com` y `vt.tiktok.com` necesitan resolverse primero; esta versión no los expande automáticamente.
- Un video eliminado, privado o no disponible no podrá reproducirse.
- TikTok puede limitar la disponibilidad del reproductor incrustado.

## Sobre ChatGPT

Este repositorio crea una aplicación web independiente. **No instala por sí solo una extensión dentro de ChatGPT**. Para una integración real con ChatGPT haría falta desarrollar y alojar una integración compatible con las opciones de conexión disponibles en la cuenta.

## Documentación oficial

- [TikTok Embed Player](https://developers.tiktok.com/docs/en/embed-player)
