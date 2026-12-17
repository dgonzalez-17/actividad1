# Registro de uso de IA (Edwin)

Mi parte: **login y perfil**. Rama: `edwin/login-perfil`. El registro común del grupo está en `docs/IA_LOG.md`.

La primera versión de mi parte se escribió en TypeScript; el proyecto usa JavaScript (JSX), así que el código se adaptó. Algunas capturas son de esa primera versión.

---

## #1 — Datos de prueba: 3 usuarios (Edwin, 15 dic)

**Herramienta:** Claude Code
**Prompt:** >
Tengo el proyecto Relatos de papel (React + TypeScript + Vite). Revisa la interfaz User en src/types/User.ts.

QUÉ QUIERO
Datos de prueba: 3 usuarios ficticios para el login (la app no tiene registro).

CÓMO LO QUIERO

- Dame el código completo de src/data/users.ts.
- Importa el tipo con: import type { User } from '../types/User'
- Exporta: export const users: User[]
- Nombres y apellidos en español; emails con dominio @relatosdepapel.test.
- Contraseñas de prueba sencillas (por ejemplo "lector123"), nunca reales.
- Solo el array: sin funciones ni dependencias nuevas.

**Resultado:** correcto
**Qué falló y cómo lo corregí:** nada. Generó los 3 usuarios a la primera, con los emails de prueba que pedí.
**Nota:** con estos usuarios probé mi parte en la primera versión. En la aplicación se usan los usuarios comunes del grupo (`src/utils/users.js`).
**Líneas generadas:** 23
**Tiempo estimado ahorrado:** ~10 min
**Captura:** docs/edwin/01-usuarios.webp


## #2 — Datos de prueba: pedidos (Edwin, 15 dic)

**Herramienta:** Claude Code
**Prompt:** >
Revisa src/types/User.ts (interfaces Order y OrderItem), src/data/users.ts y src/data/books.ts.

QUÉ QUIERO
Pedidos de prueba: 7 pedidos por cada usuario de users.ts, para comprobar que el perfil muestra solo los 5 últimos.

CÓMO LO QUIERO

- Dame el código completo de src/data/orders.ts.
- Genera los pedidos con código (bucle sobre users y el operador %, como en books.ts), no escritos uno a uno.
- Cada pedido lleva de 1 a 3 libros tomados de books por índice, con su id, título y precio, y cantidad 1 o 2.
- El total se calcula con reduce y se redondea a 2 decimales.
- Fechas en formato 'YYYY-MM-DD' entre septiembre y diciembre de 2026, sin repetirse dentro del mismo usuario.
- Exporta: export const orders: Order[]
- No ordenes ni filtres aquí: eso lo hago yo en el perfil.

**Resultado:** correcto, con un ajuste
**Qué falló y cómo lo corregí:** mi prompt decía «septiembre a diciembre», pero un pedido posterior al 15 de diciembre sería del futuro. La IA lo detectó y limitó el día del mes del 1 al 14. Comprobé que salen 21 pedidos (7 por usuario), con ids únicos, sin fechas repetidas por usuario y con los totales bien sumados.
**Nota:** en la aplicación se usan los pedidos comunes del grupo (`src/utils/orders.js`).
**Líneas generadas:** 47
**Tiempo estimado ahorrado:** ~30-40 min
**Captura:** docs/edwin/02-pedidos-1.webp y docs/edwin/02-pedidos-2.webp


## #3 — Lógica: contexto de autenticación (Edwin, 15 dic)

**Herramienta:** Claude Code
**Prompt:** "Sigue con el AuthContext" (siguiente paso del plan: dar `user`, `login` y `logout` a toda la app desde el contexto de autenticación).
**Nota:** esta parte es lógica, no estilos ni datos de prueba. La declaro igualmente para que el registro sea completo.
**Resultado:** correcto
**Qué hace:** en `src/context/auth/AuthProvider.jsx`, `useState` guarda el usuario; `login` comprueba email y contraseña con `autenticar()` y devuelve true o false; `logout` pone el usuario a null; `useEffect` guarda solo el id del usuario en localStorage (nunca la contraseña), para que la sesión no se pierda al recargar. Los componentes leen la sesión con `useContext(AuthContext)`.
**Qué comprobé:** contraseña mala → false y sin sesión; tras recargar la sesión sigue; tras logout se borra de localStorage.
**Líneas generadas:** ~37
**Tiempo estimado ahorrado:** ~30-40 min
**Captura:** docs/edwin/03-authcontext-1.webp, docs/edwin/03-authcontext-2.webp y docs/edwin/03-main.webp


## #4 — Ayuda guiada: rutas protegidas (Edwin, 15 dic)

**Herramienta:** Claude Code
**Prompt:** "Dime a mí qué hacer y yo lo hago para el paso 5" (proteger /checkout y /perfil).
**Nota:** esta vez la IA no escribió la solución. Me dio un esqueleto con 3 TODO y me explicó Navigate y replace. La lógica la escribí yo.
**Resultado:** correcto a la primera
**Qué hice yo:** sacar user del contexto, redirigir con `<Navigate to="/login" replace />` si no hay sesión y devolver children si la hay.
**Nota:** en la aplicación se usa el `ProtectedRoute` común del grupo (`src/components/utils/ProtectedRoute`), que sigue la misma lógica; yo protejo con él la ruta `/perfil`.
**Qué comprobé:** sin sesión, /perfil y /checkout redirigen a /login; con sesión se abren.
**Líneas generadas:** ~8 del esqueleto (las líneas de lógica, ~10, son mías)
**Tiempo estimado ahorrado:** ~10 min
**Captura:** —


## #5 — Estilos: página de login (Edwin, 15 dic)

**Herramienta:** Claude Code
**Prompt:** >
Esta es mi página de login de Relatos de papel (React + Tailwind CSS v4), en src/pages/Login.tsx. La lógica ya funciona.

QUÉ QUIERO
Estilos para que el login sea atractivo y coherente con una librería online.

CÓMO LO QUIERO

- Cambia SOLO los className y la estructura visual. No toques useState, handlers, nombres de variables ni imports.
- Tarjeta centrada, de unos 400px de ancho máximo, que se vea bien en móvil y en escritorio.
- El mensaje de error, en rojo y con role="alert".
- Si src/index.css tiene colores o clases comunes del proyecto, úsalos; si no, paleta sobria (tonos papel/crema con un color de acento).
- Devuélveme el archivo completo.

**Resultado:** parcial, corregido en el momento
**Qué falló y cómo lo corregí:** la IA añadió el atributo `required` a los inputs. Eso cambia el comportamiento (el navegador bloquea el envío vacío) y mi prompt decía que solo tocara la parte visual. Se quitó. Además de los estilos añadió etiquetas (label) y placeholders, que mejoran la accesibilidad. En el proyecto, los estilos están en `src/components/pages/Login/Login.css` y siguen la paleta común (`#12223A`, `#9A5B2B`, `#E6DCCB`) y el componente `Button` del grupo.
**Qué comprobé:** en escritorio y en móvil el error se ve en rojo y el login correcto sigue llevando a /perfil.
**Líneas generadas:** ~95
**Tiempo estimado ahorrado:** ~30 min
**Captura:** prompt y respuesta en docs/edwin/05-login-prompt.webp; código en docs/edwin/05-login-codigo-1.webp, 05-login-codigo-2.webp y 05-login-codigo-3.webp; resultado en docs/edwin/05-login-escritorio.webp, 05-login-error.webp y 05-login-movil.webp; versión final del proyecto en docs/edwin/05-login-jsx.webp



## #6 — Perfil con últimos pedidos, OrderList y cerrar sesión (Edwin, 16 dic)

**Herramienta:** Claude Code
**Prompt:** siguiente paso del plan: página de perfil protegida con los datos del usuario, sus 5 últimos pedidos en un componente `OrderList` y un botón «Cerrar sesión», con estilos en la paleta común del proyecto.
**Nota:** incluye lógica (perfil, lista y cierre de sesión) y estilos (`Profile.css` y `OrderList.css`).
**Resultado:** parcial, corregido
**Qué hace:** `src/components/pages/Profile/Profile.jsx` muestra avatar con iniciales, nombre, email, teléfono y dirección, y obtiene los 5 últimos pedidos con `ultimosPedidos()`. `src/components/utils/OrderList/OrderList.jsx` solo pinta la lista que recibe: código, fecha, estado, libros y total con el envío. La ruta `/perfil` se añadió en `App.jsx`, protegida con `ProtectedRoute`.
**Qué falló y cómo se corrigió:**
- Al cerrar sesión debía ir a la página principal, pero acababa en el login: `ProtectedRoute` reacciona al `logout()` antes de que se procese la navegación (React Router 7). Cambiar el orden no lo arregló. Se dejó que `ProtectedRoute` lleve al login, que es lo habitual.
- En móvil los precios se partían en dos líneas («S/» y el número). Se añadió `white-space: nowrap`. La captura de móvil es de antes de ese arreglo.

**Qué comprobé:** `/perfil` sin sesión lleva al login; `lector@correo.com` ve 5 de sus 6 pedidos; la sesión sigue tras recargar; desde `/checkout` sin sesión, tras entrar con `andres@correo.com`, vuelve a `/checkout`; «Cerrar sesión» lleva al login y el Header vuelve a «Mi cuenta»; en móvil (375 px) se ve bien. `vite build` compila sin errores.
**Líneas generadas:** ~205
**Tiempo estimado ahorrado:** ~1 h
**Captura:** docs/edwin/06-perfil-escritorio.webp y docs/edwin/06-perfil-movil.webp

---

## Resumen

- Respuestas correctas o parcialmente correctas: 6 de 6 (100 %; dos parciales, corregidas)
- Respuestas incorrectas: 0
- Líneas aproximadas generadas con IA: ~415
- Tiempo estimado ahorrado: ~3 h
