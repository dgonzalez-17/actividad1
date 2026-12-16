import { useContext, useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../../../context/auth/AuthContext.jsx";

export default function Login() {
    const { user, login } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    // Si venía de una ruta protegida (p. ej. el checkout), vuelve allí; si no, al perfil.
    const destino = location.state?.from?.pathname ?? "/perfil";

    if (user) return <Navigate to={destino} replace />;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (login(email, password)) {
            navigate(destino, { replace: true });
        } else {
            setError("Email o contraseña incorrectos");
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <h1>Iniciar sesión</h1>

            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />

            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />

            <button type="submit">Entrar</button>
            {error && <p style={{ color: "red" }}>{error}</p>}
        </form>
    );
}
