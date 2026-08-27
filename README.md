# Nova IA

Chat web listo para subir a GitHub Pages.

## Archivos

- `index.html`
- `style.css`
- `script.js`

## Cómo subirlo a GitHub Pages

1. Crea un repositorio nuevo en GitHub.
2. Sube los tres archivos.
3. Abre **Settings**.
4. Entra a **Pages**.
5. En **Build and deployment**, selecciona **Deploy from a branch**.
6. Elige la rama `main` y la carpeta `/root`.
7. Guarda los cambios.

GitHub te mostrará la dirección pública de tu chat.

## Importante sobre una IA real

Esta versión funciona de inmediato en **modo demo local**.

No pongas una API key directamente en `script.js`, porque GitHub Pages publica el
código y otras personas podrían verla.

Para usar una IA real necesitas un backend seguro. El archivo `script.js` ya
incluye una sección comentada donde puedes conectar ese backend.
