import { CartContext } from "./CartContext";

export function CartProvider({children}) {
    const [items, setItems] = useState([]);
    const [cantidad, setCantidad] = useState(0);
    const [total, setTotal] = useState(0);

    const actualizarCarrito = ((item) => {
        setItems(item);
        setCantidad(nuevosItems.reduce((acc, i) => acc + i.cantidad, 0));
        setTotal(nuevosItems.reduce((acc, i) => acc + i.precio * i.cantidad, 0));
    });
    const agregarItem = ((libro) => {
        const existe = items.find((i) => i.id == libro.id);

        if (existe) {
            actualizarCarrito(
                items.map((i) =>
                    i.id === libro.id ? { ...i, cantidad: i.cantidad + 1 } : i
                )
            );
        } else {
            actualizarCarrito([...items, { ...libro, cantidad: 1}]);
        }
    });
    const modificarItem = ((id, nvaCantidad) => {
        if (cantidad <= 0) {
            eliminarItem(id);
            return;
        }

        actualizarCarrito(
            items.map((i) => (i.id === id ? { ...i, cantidad: nvaCantidad} : i))
        );
    });
    const eliminarItem = ((id) => {
        actualizarCarrito(items.filter((i) => i.id !== id));
    });

    return (
        <CartContext.Provider value={{items, cantidad, total, agregarItem, modificarItem, eliminarItem}}>
            {children}
        </CartContext.Provider>
    );
}