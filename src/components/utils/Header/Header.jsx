import { useContext, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import Dropdown from "react-bootstrap/Dropdown";
import { AuthContext } from "../../../context/auth/AuthContext.jsx";
import { useCart } from "../../../context/cart/CartContext.jsx";
import { Button } from "../Button/Button.jsx";
import "./Header.css";

const dinero = (n) => `S/ ${n.toFixed(2)}`;

export default function Header() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const { user } = useContext(AuthContext);
    const { items, cantidad, total, modificarItem, eliminarItem } = useCart();
    const [carritoAbierto, setCarritoAbierto] = useState(false);

    // Buscador: lleva al catálogo con el término en la URL (?q=...). Por ahora solo filtra por título.
    const buscar = (e) => {
        e.preventDefault();
        const termino = e.currentTarget.elements.q.value.trim();
        navigate(termino ? `/catalogo?${new URLSearchParams({ q: termino })}` : "/catalogo");
    };

    const finalizarCompra = () => {
        setCarritoAbierto(false);
        navigate("/checkout"); // si no hay sesión, ProtectedRoute redirige a /login
    };

    return (
        <>
        <section className="container-fluid header p-2 d-flex align-items-center gap-3">
            <div className="logo">
                <Link to="/index">
                    <img src="/logo.png" alt="Relatos de papel" />
                </Link>
            </div>
            <div className="buscadorHeader flex-grow-1">
                {/* key: si cambia ?q= (p. ej. al pulsar «atrás») el campo se actualiza */}
                <form onSubmit={buscar} role="search" key={searchParams.get("q") ?? ""}>
                    <input
                        type="search"
                        name="q"
                        className="form-control"
                        placeholder="Buscar libros por título"
                        aria-label="Buscar libros por título"
                        defaultValue={searchParams.get("q") ?? ""}
                    />
                    <Button type="submit" title="Buscar">Buscar</Button>
                </form>
            </div>
            <div className="menu d-flex align-items-center gap-3">
                <div className="idioma">Es</div>
                <div className="cuenta">
                    {user ? <Link to="/perfil">Hola, {user.nombre}</Link> : <Link to="/login">Mi cuenta</Link>}
                </div>
                <Dropdown
                    className="shortCart"
                    align="end"
                    autoClose="outside"
                    show={carritoAbierto}
                    onToggle={(abierto) => setCarritoAbierto(abierto)}
                >
                    <Dropdown.Toggle variant="secondary" id="carrito-toggle">
                        Carrito ({cantidad}) · {dinero(total)}
                    </Dropdown.Toggle>
                    <Dropdown.Menu className="carritoMenu">
                        {items.length === 0 ? (
                            <div>Tu carrito está vacío.</div>
                        ) : (
                            <>
                                {items.map((i) => (
                                    <div className="linea" key={i.id}>
                                        <div>
                                            {i.titulo}
                                            <small>{i.formato} · {dinero(i.precio)}</small>
                                        </div>
                                        <div className="cantidad">
                                            <Button variant="secondary" title="Quitar una unidad" onClick={() => modificarItem(i.id, i.cantidad - 1)}>-</Button>
                                            <span>{i.cantidad}</span>
                                            <Button variant="secondary" title="Añadir una unidad" onClick={() => modificarItem(i.id, i.cantidad + 1)}>+</Button>
                                            <Button variant="secondary" title="Eliminar del carrito" onClick={() => eliminarItem(i.id)}>Eliminar</Button>
                                        </div>
                                    </div>
                                ))}
                                <div className="total"><span>Total</span><span>{dinero(total)}</span></div>
                                <Button onClick={finalizarCompra} title="Finalizar compra">Finalizar compra</Button>
                            </>
                        )}
                    </Dropdown.Menu>
                </Dropdown>
            </div>
        </section>
        </>
    );
}
