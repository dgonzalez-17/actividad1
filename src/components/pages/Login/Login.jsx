import { useContext, useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../../../context/auth/AuthContext.jsx";
import { Button } from "../../utils/Button/Button.jsx";
import "./Login.css";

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
        <div className="container login">
            <form onSubmit={handleSubmit} className="loginCard">
                <p className="marca">Relatos de papel</p>
                <h1>Iniciar sesión</h1>
                <p className="subtitulo">Accede para ver tu perfil y finalizar tus compras.</p>

                <div className="mb-3">
                    <label htmlFor="login-email" className="form-label">Email</label>
                    <input
                        id="login-email"
                        type="email"
                        className="form-control"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="tu@correo.com"
                        autoComplete="email"
                    />
                </div>

                <div className="mb-3">
                    <label htmlFor="login-password" className="form-label">Contraseña</label>
                    <input
                        id="login-password"
                        type="password"
                        className="form-control"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        autoComplete="current-password"
                    />
                </div>

                {error && <div className="alert alert-danger py-2" role="alert">{error}</div>}

                <Button type="submit" title="Entrar">Entrar</Button>
            </form>
        </div>
    );
}
