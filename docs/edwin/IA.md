# Registro de uso de IA (Edwin)

Mi parte: **login y perfil** (sesión, login, perfil con últimos pedidos y cerrar sesión).
Rama: `edwin/login-perfil`. El registro común del grupo está en `docs/IA_LOG.md`.

**Contexto:** empecé mi parte por error en otro repositorio (`relatos-de-papel`, en TypeScript con Tailwind). Allí escribí yo la lógica del login. Al ver que el repo correcto era este (JavaScript con Bootstrap, y ya con usuarios, pedidos y ProtectedRoute propios), pedí a la IA que adaptara mi trabajo a este proyecto en lugar de copiarlo tal cual.

---

## #1 — Lógica: login, logout y sesión guardada en el AuthProvider (Edwin, 16 dic)

**Herramienta:** Claude Code
**Prompt:** «Me equivoqué de repo, ¿me puedes ayudar pasando este trabajo que hicimos a otro repo?» → «Sí, adáptala» (tras revisar el repo y proponer el plan).
**Resultado:** correcto
**Qué hace:** añade `login(email, password)`, que usa el `autenticar()` que ya existía en `users.js` y devuelve true o false, y `logout()`. Un `useEffect` guarda solo el id del usuario en `localStorage` (nunca la contraseña), para que la sesión no se pierda al recargar. Se mantiene `setUser` para no romper el código del resto del grupo.
**Líneas generadas:** ~37
**Tiempo estimado ahorrado:** ~20 min
**Captura:** —

## #2 — Login: mi lógica adaptada a JS + estilos (Edwin, 16 dic)

**Herramienta:** Claude Code
**Prompt:** el mismo de la #1.
**Resultado:** correcto
**Qué hizo la IA:** pasó a JavaScript la lógica del login que escribí yo en el otro repo (estado del formulario, `login()`, error y redirección) y añadió que, si vienes de una ruta protegida como el checkout, vuelves allí después de entrar. Los estilos (`Login.css`) siguen la paleta del proyecto (`#12223A`, `#9A5B2B`, `#E6DCCB`) y el componente `Button` del grupo.
**Líneas generadas:** ~37 de lógica adaptada (la lógica original es mía) y ~95 de estilos
**Tiempo estimado ahorrado:** ~30 min
**Captura:** docs/edwin/01-login-error.webp

## #3 — Perfil, OrderList, ruta /perfil y cerrar sesión (Edwin, 16 dic)

**Herramienta:** Claude Code
**Prompt:** el mismo de la #1.
**Resultado:** parcial, corregido
**Qué hace:** página de perfil protegida con avatar de iniciales, nombre, email, teléfono, dirección, botón «Cerrar sesión» y los 5 últimos pedidos (usa `ultimosPedidos()` de `orders.js`). `OrderList` solo pinta la lista que recibe: código, fecha, estado, libros y total con el envío.
**Qué falló y cómo se corrigió:**
- Al cerrar sesión debía ir a la página principal, pero acababa en el login: `ProtectedRoute` reacciona al `logout()` antes de que se procese la navegación (React Router 7). Cambiar el orden no lo arregló. Se dejó que `ProtectedRoute` lleve al login, que es lo habitual, sin forzarlo.
- En móvil los precios se partían en dos líneas («S/» y el número). Se añadió `white-space: nowrap`. La captura de móvil es de antes de ese arreglo.

**Qué comprobé en el navegador:** `/perfil` sin sesión lleva al login; con contraseña mala sale el error; `lector@correo.com` ve 5 de sus 6 pedidos; la sesión sigue tras recargar; desde `/checkout` sin sesión, tras entrar con `andres@correo.com`, vuelve a `/checkout`; «Cerrar sesión» lleva al login y el Header vuelve a «Mi cuenta»; en móvil (375 px) se ve bien. `vite build` compila sin errores.
**Líneas generadas:** ~205
**Tiempo estimado ahorrado:** ~1 h
**Captura:** docs/edwin/02-perfil-escritorio.webp y docs/edwin/03-perfil-movil.webp

---

## Resumen

- Respuestas correctas o parcialmente correctas: 3 de 3 (100 %; una parcial, corregida)
- Respuestas incorrectas: 0
- Líneas aproximadas generadas con IA: ~375
- Tiempo estimado ahorrado: ~1 h 50 min
