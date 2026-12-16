import "./OrderList.css";

const dinero = (n) => `S/ ${n.toFixed(2)}`;

// 'YYYY-MM-DD' → «12 de diciembre de 2026». Se añade la hora para que no cambie el día por la zona horaria.
const fechaLarga = (fecha) =>
    new Date(`${fecha}T00:00:00`).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });

// Lista de pedidos: solo pinta lo que recibe; qué pedidos mostrar lo decide quien la usa.
export default function OrderList({ pedidos }) {
    if (pedidos.length === 0) {
        return <p className="orderList vacio">Todavía no has hecho ningún pedido.</p>;
    }

    return (
        <ul className="orderList">
            {pedidos.map((p) => (
                <li className="pedido" key={p.id}>
                    <div className="cabecera">
                        <div>
                            <strong>{p.id}</strong>
                            <span className="fecha">{fechaLarga(p.fecha)}</span>
                        </div>
                        <span className="estado">{p.estado}</span>
                    </div>
                    <ul className="libros">
                        {p.items.map((i) => (
                            <li key={`${i.libroId}-${i.tipo}`}>
                                <span>
                                    {i.titulo} <small className="text-muted">({i.formato}) × {i.cantidad}</small>
                                </span>
                                <span>{dinero(i.precio * i.cantidad)}</span>
                            </li>
                        ))}
                    </ul>
                    <div className="total">
                        <span>Total{p.envio ? ` (envío ${dinero(p.envio)} incluido)` : ""}</span>
                        <span>{dinero(p.total)}</span>
                    </div>
                </li>
            ))}
        </ul>
    );
}
