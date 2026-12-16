import { useState } from "react";
import { CartContext } from "./CartContext.jsx";

// Cada item: { id, libroId, titulo, autor, tipo, formato, precio, cantidad }
// `id` identifica la línea del carrito (libro + formato); `cantidad` y `total` se derivan de items.
export function CartProvider({ children }) {
    const [items, setItems] = useState([]);

    const cantidad = items.reduce((acc, i) => acc + i.cantidad, 0);
    const total = items.reduce((acc, i) => acc + i.precio * i.cantidad, 0);

    const agregarItem = (libro) => {
        setItems((actuales) =>
            actuales.some((i) => i.id === libro.id)
                ? actuales.map((i) => (i.id === libro.id ? { ...i, cantidad: i.cantidad + 1 } : i))
                : [...actuales, { ...libro, cantidad: 1 }]
        );
    };

    const modificarItem = (id, nuevaCantidad) => {
        setItems((actuales) =>
            nuevaCantidad <= 0
                ? actuales.filter((i) => i.id !== id)
                : actuales.map((i) => (i.id === id ? { ...i, cantidad: nuevaCantidad } : i))
        );
    };

    const eliminarItem = (id) => {
        setItems((actuales) => actuales.filter((i) => i.id !== id));
    };

    const vaciarCarrito = () => setItems([]);

    return (
        <CartContext.Provider
            value={{ items, cantidad, total, agregarItem, modificarItem, eliminarItem, vaciarCarrito }}
        >
            {children}
        </CartContext.Provider>
    );
}
