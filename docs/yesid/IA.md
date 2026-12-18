# Registro de uso de IA (Yesid)

Mi parte: datos de prueba, detalle de libro, checkout, `ProtectedRoute`, hook `useBook`, carrito del Header, buscador y catálogo. Herramienta en todos los usos: **Claude Code**. Ramas: `yesid/datos-detalle-checkout` (PR #1) y `yesid/cierre-pendientes`. El resumen común del grupo está en `docs/IA_LOG.md`.

> Líneas y tiempos aproximados. Los prompts están resumidos con mis palabras: indican qué pedí y con qué contexto, no son una transcripción literal.

## #1 — Datos de prueba: libros, usuarios y pedidos
- **Prompt (resumen):** pedí ayuda con la Actividad 1 de Desarrollo Web Full Stack, pegué lo que el grupo había repartido y lo que faltaba, y le pedí que revisara el repositorio para ver en qué podía aportar.
- **Nota:** no pedí los datos de prueba de forma explícita: la IA los propuso al ver que `books.js`, `users.js` y `orders.js` estaban vacíos y bloqueaban al resto. El catálogo ampliado a 500 libros con portadas lo generó otro integrante; esa parte la documenta quien la hizo.
- **Resultado:** `books.js` (26 libros con precios del diseño UX, y casos de stock 0, solo ebook y solo físico), `users.js` con `autenticar()` y `orders.js` con 8 pedidos y totales calculados. Después se ampliaron a 500 libros con portadas SVG.
- **Qué comprobé:** los totales de los pedidos, los casos límite de stock y que el usuario 1 devuelve 5 pedidos en `ultimosPedidos`.
- **Correcto / parcial / incorrecto:** correcto (sirvió tal cual).
- **Líneas:** ~220 (solo los 26 libros).
- **Tiempo ahorrado:** ~1 h (estimado).

## #2 — Detalle de libro, checkout, `ProtectedRoute` y hook `useBook`
- **Prompt (resumen):** continué la misma conversación pidiendo que implementara las vistas pendientes con ese contexto, y luego que hiciera el commit y el push. Como el repositorio original era público y no tenía permisos de escritura, trabajamos desde un fork y abrimos el PR #1.
- **Nota:** es lógica, no estilos ni datos; se declara igualmente.
- **Resultado:** `BookDetail` (único lugar donde se añade al carrito), `Checkout` protegido (alerta, vaciar carrito y redirigir), `ProtectedRoute`, hooks `useBook`/`useBooks` con `useEffect` y `setTimeout`, `CartProvider` corregido y `vercel.json`.
- **Qué falló y cómo se corrigió:** `CartProvider` no compilaba (faltaba `useState` y había una variable sin definir) y no estaba montado en `App`, así que se reescribió. El lint marcó un `setState` síncrono dentro de un efecto y `loading` se derivó de la clave de búsqueda.
- **Correcto / parcial / incorrecto:** parcial, corregido (la corrección fue la del `setState` en el efecto).
- **Líneas:** ~350.
- **Tiempo ahorrado:** ~3 h (estimado).

## #3 — Carrito del Header, buscador y catálogo
- **Prompt (resumen):** indiqué que me había encargado del carrito y del buscador, y pedí que revisara qué había ya hecho en el repositorio y lo completara; después confirmé que siguiera con la implementación.
- **Nota:** es lógica; se declara igualmente.
- **Resultado:** buscador por título (`/catalogo?q=`), carrito desplegable con +/- y eliminar, catálogo con filtro de género, orden y paginación, y `CardBook` y `Home` con datos reales.
- **Qué falló y cómo se corrigió:** `FormData` no recibía el formulario en las pruebas y se cambió por `elements.q.value`; el logo con ruta relativa se rompía en `/catalogo/:id` y se pasó a ruta absoluta.
- **Correcto / parcial / incorrecto:** parcial, corregido (lectura del formulario del buscador y ruta del logo).
- **Líneas:** ~330.
- **Tiempo ahorrado:** ~2 h (estimado).

## #4 — Revisión del repositorio y guion del vídeo
- **Resultado:** comparación de `main` con el enunciado, pruebas automáticas temporales de los flujos y guion de la vídeo-memoria.
- **Líneas:** ninguna en el proyecto (no se cuenta como uso en los totales).

## Resumen (Yesid)
- Usos con código: 3.
- Correctas: 1 (#1). Parciales, corregidas: 2 (#2 y #3). Incorrectas: 0.
- Líneas aproximadas generadas con IA: ~900.
- Tiempo estimado ahorrado: ~6 h.

## Lección aprendida: cómo escribiría ahora los prompts
Mis prompts fueron abiertos y sin restricciones. Funcionaron porque la IA pudo leer el repositorio, pero eso hizo que decidiera por su cuenta qué construir y que la primera parte de la sesión se fuera en revisar el estado del proyecto. Lo que haría desde ahora es dar contexto, objetivo, restricciones y formato de entrega. Por ejemplo, para el detalle de libro:

> Contexto: React 19 + Vite + react-router-dom, sin back-end; los datos viven en `src/utils/*.js`.
> Objetivo: vista de detalle de libro en `/catalogo/:bookId`, único lugar donde se añade al carrito.
> Restricciones: solo JS/JSX, sin librerías nuevas, `npm run lint` sin errores, sin tocar el login ni el perfil de otros compañeros.
> Entrega: lista de archivos modificados y cómo probarlo.

Este ejemplo es la versión mejorada que usaría, no el prompt que usé.
