import { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { AuthContext } from "../../../context/auth/AuthContext.jsx";

// Envuelve las rutas protegidas (checkout, perfil): si no hay usuario autenticado
// redirige a /login y recuerda a dónde quería ir en location.state.from.
export default function ProtectedRoute({ children }) {
    const { user } = useContext(AuthContext);
    const location = useLocation();

    if (!user) {
        return <Navigate to="/login" replace state={{ from: location }} />;
    }
    return children;
}
