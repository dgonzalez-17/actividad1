# Relatos de Papel · Front-end (Actividad 1)

SPA con React + Vite para la asignatura Desarrollo Web: Full Stack. Usa datos de prueba (mocks) en `src/utils`, sin back-end.

## Arrancar en local

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # genera dist/
```

## Usuarios de prueba

| Correo | Contraseña |
| --- | --- |
| lector@correo.com | lector123 |
| andres@correo.com | andres123 |

## Rutas

| Ruta | Vista | Protegida |
| --- | --- | --- |
| `/` | Landing | No |
| `/index` | Página principal | No |
| `/login` | Inicio de sesión | No |
| `/catalogo` | Catálogo y búsqueda por título | No |
| `/catalogo/:bookId` | Detalle del libro (único lugar donde se añade al carrito) | No |
| `/checkout` | Resumen y pago simulado | Sí |
| `/perfil` | Datos del usuario y últimos 5 pedidos | Sí |

Las rutas protegidas se envuelven con `ProtectedRoute` (`src/components/utils/ProtectedRoute`).

## Estructura

- `src/components/pages`: vistas (Landing, Home, Login, Catalog, BookDetail, Checkout, …).
- `src/components/utils`: componentes reutilizables (Header, Footer, Button, CardBook, BookCover, ProtectedRoute, …).
- `src/context/auth`: usuario autenticado (`AuthContext`).
- `src/context/cart`: carrito (`CartContext`, `useCart`, `CartProvider`).
- `src/hooks`: custom hooks (`useBook`, `useBooks`).
- `src/utils`: datos de prueba (`books.js`, `users.js`, `orders.js`).

## Despliegue

Vercel (`vercel.json` redirige todas las rutas a `index.html` para que React Router funcione al recargar).

## Uso de IA

Registro de prompts y resultados en [`docs/IA_LOG.md`](docs/IA_LOG.md).
