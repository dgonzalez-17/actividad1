// Usuarios de prueba (mocks). No hay registro: se asume que los usuarios ya existen.
// Las contraseñas están en texto plano solo porque es un mock sin back-end.

export const usuarios = [
    {
        id: 1, nombre: "Lucía", apellidos: "Mendoza Rojas", email: "lector@correo.com",
        password: "lector123", telefono: "+51 987 654 321", direccion: "Av. Los Olivos 245, Lima", idioma: "es",
    },
    {
        id: 2, nombre: "Andrés", apellidos: "Pérez Quispe", email: "andres@correo.com",
        password: "andres123", telefono: "+51 912 345 678", direccion: "Jr. Cusco 810, Arequipa", idioma: "es",
    },
];

// Devuelve el usuario sin la contraseña si las credenciales son correctas; si no, null.
export function autenticar(email, password) {
    const usuario = usuarios.find(
        (u) => u.email.toLowerCase() === String(email).trim().toLowerCase() && u.password === password
    );
    if (!usuario) return null;
    const publico = { ...usuario };
    delete publico.password;
    return publico;
}
