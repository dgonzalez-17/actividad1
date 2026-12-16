import { createContext, useContext } from "react";

export const CartContext = createContext(null);

// Hook para consumir el carrito desde cualquier componente.
export const useCart = () => useContext(CartContext);
// Alias del nombre anterior (userCart) para no romper imports existentes.
export const userCart = useCart;
