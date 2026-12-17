import {useEffect, useState} from "react";
import {AuthContext} from "./AuthContext.jsx";
import {autenticar, usuarios} from "../../utils/users.js";

// Solo se guarda el id del usuario, nunca la contraseña.
const STORAGE_KEY = "relatos-usuario-id";

// Al cargar la página, recupera la sesión guardada (si la hay), sin la contraseña.
const usuarioGuardado = () => {
    const id = Number(localStorage.getItem(STORAGE_KEY));
    const usuario = usuarios.find((u) => u.id === id);
    if (!usuario) return null;
    const publico = { ...usuario };
    delete publico.password;
    return publico;
};

export const AuthProvider = ({children}) => {
    const [user, setUser] = useState(usuarioGuardado);

    // Cada vez que cambia la sesión, la guarda o la borra de localStorage.
    useEffect(() => {
        if (user) {
            localStorage.setItem(STORAGE_KEY, String(user.id));
        } else {
            localStorage.removeItem(STORAGE_KEY);
        }
    }, [user]);

    // Devuelve true si las credenciales son correctas (y abre la sesión), false si no.
    const login = (email, password) => {
        const usuario = autenticar(email, password);
        if (!usuario) return false;
        setUser(usuario);
        return true;
    };

    const logout = () => setUser(null);

    return(
        <AuthContext.Provider value={{ user, setUser, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
