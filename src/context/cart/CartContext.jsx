import { createContext, useContext } from "react";

export const CartContext = createContext();
export const userCart =  () => useContext(CartContext);