# Registro de uso de IA (Yesid)

Mi parte: datos de prueba, detalle de libro, checkout, `ProtectedRoute`, hook `useBook`, carrito del Header, buscador y catálogo. Herramienta en todos los usos: **Claude Code**. Ramas: `yesid/datos-detalle-checkout` (PR #1) y `yesid/cierre-pendientes`.

> Completar: pegar el prompt literal de cada uso, marcar correcto/parcial/incorrecto y poner el tiempo ahorrado. Las líneas son aproximadas.

## #1 — Datos de prueba: libros, usuarios y pedidos
- **Prompt (real, solo con la ortografía corregida):** «Ayúdame ahora con la de Desarrollo Web Full Stack, la actividad uno. En el grupo lo último que dijeron fue: [chat pegado con lo que cada uno hace y lo que falta]. Entonces no sé en qué ayudar, o qué hacemos, pero hay que.»
- **Nota:** no pedí los datos de prueba de forma explícita; la IA los eligió al ver que `books.js`, `users.js` y `orders.js` estaban vacíos y bloqueaban al resto. El catálogo ampliado a 500 libros con portadas lo generó otro integrante con su propio prompt; esa parte la documenta quien la hizo.
- **Resultado:** `books.js` (26 libros con precios del diseño UX, casos de stock 0, solo ebook y solo físico), `users.js` con `autenticar()` y `orders.js` con 8 pedidos y totales calculados. Después se ampliaron a 500 libros con portadas SVG.
- **Qué comprobé:** totales de pedidos, que el usuario 1 devuelve 5 pedidos en `ultimosPedidos`.
- **Correcto / parcial / incorrecto:** _(completar)_
- **Líneas:** ~220 (26 libros). _(sumar las del catálogo de 500 si se generaron con IA)_
- **Tiempo ahorrado:** _(completar)_

## #2 — Detalle de libro, checkout, `ProtectedRoute` y hook `useBook`
- **Prompts (reales, ortografía corregida):** el mismo de arriba, más «Sí, haz el commit y el push» y «Pero está público, debería poderse hacer push» (que llevó a hacer un fork y abrir el PR #1).
- **Nota:** es lógica, no estilos ni datos. Se declara igualmente.
- **Resultado:** `BookDetail` (único lugar donde se añade al carrito), `Checkout` protegido (alerta, vaciar carrito y redirigir), `ProtectedRoute`, hooks `useBook`/`useBooks` con `useEffect` y `setTimeout`, `CartProvider` corregido y `vercel.json`.
- **Qué falló y cómo se corrigió:** `CartProvider` no compilaba (faltaba `useState`, variable sin definir) y no estaba montado en `App`; se reescribió. El lint marcó un `setState` síncrono en un efecto y se derivó `loading` de la clave.
- **Correcto / parcial / incorrecto:** _(completar)_
- **Líneas:** ~350
- **Tiempo ahorrado:** _(completar)_

## #3 — Carrito del Header, buscador y catálogo
- **Prompts (reales, ortografía corregida):** «Yo soy Yesid, ¿no? Por si acaso, fui quien mencionó lo del carro y el search, entonces no sé qué hicimos o qué» y después «Sí, hazlo ahora».
- **Nota:** lógica. Se declara igualmente.
- **Resultado:** buscador por título (`/catalogo?q=`), carrito desplegable con +/- y eliminar, catálogo con filtro de género, orden y paginación, `CardBook` y `Home` con datos reales.
- **Qué falló y cómo se corrigió:** `FormData` no recibía el formulario en las pruebas y se cambió por `elements.q.value`; el logo con ruta relativa se rompía en `/catalogo/:id` y se pasó a ruta absoluta.
- **Correcto / parcial / incorrecto:** _(completar)_
- **Líneas:** ~330
- **Tiempo ahorrado:** _(completar)_

## #4 — Revisión del repositorio y guion del vídeo
- **Resultado:** comparación de `main` con el enunciado, pruebas automáticas temporales de los flujos y guion de la vídeo-memoria. Sin líneas de código en el proyecto.

## Lección aprendida: cómo escribiría ahora los prompts
Mis prompts reales fueron abiertos y sin restricciones (ver arriba). Funcionaron porque la IA pudo leer el repositorio, pero lo habitual es dar contexto, objetivo y límites. Esta es la versión mejorada que usaría desde ahora; **no es el prompt que usé**, es lo que cambiaría:

> Contexto: React 19 + Vite + react-router-dom, sin back-end; los datos viven en `src/utils/*.js`.
> Objetivo: vista de detalle de libro en `/catalogo/:bookId`, único lugar donde se añade al carrito.
> Restricciones: solo JS/JSX, sin librerías nuevas, `npm run lint` sin errores, sin tocar el login ni el perfil de otros compañeros.
> Entrega: lista de archivos modificados y cómo probarlo.

Con esto habría ahorrado la revisión inicial del estado del repo y evitado que la IA decidiera por su cuenta qué construir.
