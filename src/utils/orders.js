// Pedidos de prueba (mocks). Cada pedido pertenece a un usuario (usuarioId).
// El total se calcula con el mismo criterio que el checkout: subtotal + envío (solo si hay libros físicos).

import { obtenerLibro } from "./books.js";

export const COSTO_ENVIO = 12;

// linea: [libroId, "fisico" | "digital", cantidad]
function crearPedido(id, usuarioId, fecha, estado, lineas) {
    const items = lineas.map(([libroId, tipo, cantidad]) => {
        const libro = obtenerLibro(libroId);
        return {
            libroId,
            titulo: libro.titulo,
            tipo,
            formato: tipo === "fisico" ? "Libro físico" : "Ebook",
            cantidad,
            precio: tipo === "fisico" ? libro.precioFisico : libro.precioDigital,
        };
    });
    const subtotal = items.reduce((acc, i) => acc + i.precio * i.cantidad, 0);
    const envio = items.some((i) => i.tipo === "fisico") ? COSTO_ENVIO : 0;
    return { id, usuarioId, fecha, estado, items, subtotal, envio, total: Math.round((subtotal + envio) * 100) / 100 };
}

// Ordenados del más reciente al más antiguo.
export const pedidos = [
    crearPedido("RP-10482", 1, "2026-12-12", "En camino", [[1, "fisico", 1], [2, "digital", 1]]),
    crearPedido("RP-10377", 1, "2026-11-28", "Descargado", [[7, "digital", 1]]),
    crearPedido("RP-10215", 1, "2026-11-03", "Entregado", [[3, "fisico", 1]]),
    crearPedido("RP-10102", 1, "2026-10-19", "Entregado", [[19, "fisico", 2], [20, "fisico", 1]]),
    crearPedido("RP-09987", 1, "2026-09-30", "Descargado", [[13, "digital", 1], [12, "digital", 1]]),
    crearPedido("RP-09844", 1, "2026-09-02", "Entregado", [[17, "fisico", 1]]),
    crearPedido("RP-10456", 2, "2026-12-10", "Pedido confirmado", [[22, "fisico", 1], [24, "digital", 1]]),
    crearPedido("RP-10011", 2, "2026-10-05", "Entregado", [[15, "fisico", 1]]),
];

// Los últimos n pedidos de un usuario (por defecto, cinco, como pide la vista de perfil).
export function ultimosPedidos(usuarioId, n = 5) {
    return pedidos.filter((p) => p.usuarioId === usuarioId).slice(0, n);
}
