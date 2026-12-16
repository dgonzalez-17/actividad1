import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../../context/auth/AuthContext.jsx";
import { useCart } from "../../../context/cart/CartContext.jsx";
import { COSTO_ENVIO } from "../../../utils/orders.js";
import { Button } from "../../utils/Button/Button.jsx";
import "./Checkout.css";

const dinero = (n) => `S/ ${n.toFixed(2)}`;

// Vista protegida (ver ProtectedRoute en App.jsx): resumen del pedido y pago simulado.
export default function Checkout() {
    const { user } = useContext(AuthContext);
    const { items, total, vaciarCarrito } = useCart();
    const navigate = useNavigate();

    const envio = items.some((i) => i.tipo === "fisico") ? COSTO_ENVIO : 0;

    // Pago satisfactorio: alerta, vaciar carrito y redirigir a la página principal (en este orden).
    const pagar = () => {
        window.alert("Tu pedido se ha realizado con éxito.");
        vaciarCarrito();
        navigate("/index");
    };

    if (items.length === 0) {
        return (
            <div className="container checkout">
                <h2>Tu carrito está vacío</h2>
                <p>Añade algún libro desde su página de detalle para poder comprarlo.</p>
                <Link to="/catalogo" className="btn btn-primary">Ir al catálogo</Link>
            </div>
        );
    }

    return (
        <div className="container checkout">
            <h2>Resumen de tu pedido</h2>
            <div className="row">
                <div className="col-md-7 mb-4">
                    <div className="resumen">
                        {items.map((i) => (
                            <div className="linea" key={i.id}>
                                <span>
                                    {i.titulo} <small className="text-muted">({i.formato}) × {i.cantidad}</small>
                                </span>
                                <span>{dinero(i.precio * i.cantidad)}</span>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="col-md-5">
                    <div className="resumen">
                        <h5>Datos de entrega</h5>
                        <p className="mb-3">
                            {user.nombre} {user.apellidos}
                            <br />
                            {user.email}
                            <br />
                            {user.direccion}
                        </p>
                        <div className="linea"><span>Subtotal</span><span>{dinero(total)}</span></div>
                        <div className="linea"><span>Envío</span><span>{envio ? dinero(envio) : "Gratis (solo ebooks)"}</span></div>
                        <div className="linea total"><span>Total</span><span>{dinero(total + envio)}</span></div>
                        <div className="d-flex gap-2 mt-3">
                            <Button onClick={pagar} title="Pagar">Pagar {dinero(total + envio)}</Button>
                            <Link to="/catalogo" className="btn btn-secondary">Seguir comprando</Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
