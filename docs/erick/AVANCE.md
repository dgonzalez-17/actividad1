# Avance de Erick (rama `feature/carrito`)

Lo que hizo la IA (Claude Code, Claude Opus 5.5) en cada uso; sirve para pasarlo luego a `IA.md` con su prompt y su captura.
Columna «Quién»: **Erick** = escrito por Erick · **IA** = generado por la IA · **IA + Erick** = la IA dio el código y Erick lo integró.

## 17 de diciembre

| # | Qué | Archivos | Quién | Estado |
| --- | --- | --- | --- | --- |
| 1 | Guardar el carrito en `localStorage` | `context/cart/CartProvider.jsx` | IA + Erick | Commit `7b0ab4a`, subido |
| 2 | Estilos responsive (header, géneros, banner, catálogo, tarjetas, botón «Eliminar») | 6 archivos `.css` | IA | Sin commit |
| 3 | Renombrar `CCardBook.css` a `CardBook.css` | `CardBook.jsx`, `CardBook.css` | Erick | Sin commit |
| 4 | Estilos del footer (colores del proyecto y móvil) | `src/index.css` | IA | Sin commit |
| 5 | Lint: quitar `import React` sin usar | `Landing.jsx`, `MainContent.jsx`, `Button.jsx` | IA | Sin commit |
| 6 | Idioma de la página `lang="es"` | `index.html` | IA | Sin commit |
| 7 | Ruta del banner `/banner.png` y texto `alt` | `Landing.jsx` | IA | Sin commit |

## Falta

- [ ] Capturas de los usos 1, 2 y 4 a 7 en `docs/erick/capturas/`.
- [ ] Pasar los usos 2 y 4 a 7 a `IA.md` y completar los `___`.
- [ ] `CartItem` y `CartPanel` (los escribe Erick).
- [ ] PR a `main`, despliegue en Vercel y TXT con la URL.
- [ ] Vídeo.
