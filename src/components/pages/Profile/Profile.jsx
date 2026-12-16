import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../../context/auth/AuthContext.jsx";
import { ultimosPedidos } from "../../../utils/orders.js";
import { Button } from "../../utils/Button/Button.jsx";
import OrderList from "../../utils/OrderList/OrderList.jsx";
import "./Profile.css";

// Vista protegida (ver ProtectedRoute en App.jsx): datos del usuario y sus últimos cinco pedidos.
export default function Profile() {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const pedidos = ultimosPedidos(user.id, 5);
    const iniciales = `${user.nombre[0]}${user.apellidos[0]}`;

    const cerrarSesion = () => {
        logout();
        navigate("/index");
    };

    return (
        <div className="container perfil">
            <div className="row">
                <div className="col-md-4 mb-4">
                    <div className="tarjeta datos">
                        <div className="avatar" aria-hidden="true">{iniciales}</div>
                        <h2>{user.nombre} {user.apellidos}</h2>
                        <dl>
                            <dt>Email</dt>
                            <dd>{user.email}</dd>
                            <dt>Teléfono</dt>
                            <dd>{user.telefono}</dd>
                            <dt>Dirección</dt>
                            <dd>{user.direccion}</dd>
                        </dl>
                        <Button variant="secondary" onClick={cerrarSesion} title="Cerrar sesión">Cerrar sesión</Button>
                    </div>
                </div>
                <div className="col-md-8">
                    <div className="tarjeta">
                        <h3>Mis últimos pedidos</h3>
                        <OrderList pedidos={pedidos} />
                    </div>
                </div>
            </div>
        </div>
    );
}
