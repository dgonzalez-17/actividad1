import { useEffect, useState } from "react";
import { obtenerLibro, buscarLibros } from "../utils/books.js";

// Custom hook: obtiene un libro por id simulando una llamada a un back-end.
// Devuelve { book, loading }. book es undefined si el id no existe.
// Cuando haya back-end bastará con cambiar el setTimeout por un fetch.
export function useBook(id) {
    const [resultado, setResultado] = useState({ id: null, book: undefined });

    useEffect(() => {
        const timer = setTimeout(() => setResultado({ id, book: obtenerLibro(id) }), 250);
        return () => clearTimeout(timer);
    }, [id]);

    const loading = resultado.id !== id;
    return { book: loading ? undefined : resultado.book, loading };
}

// Custom hook: lista de libros filtrada por título y/o género (también simulado).
// Devuelve { books, loading }.
export function useBooks({ termino = "", genero = "" } = {}) {
    const clave = `${termino}|${genero}`;
    const [resultado, setResultado] = useState({ clave: null, books: [] });

    useEffect(() => {
        const timer = setTimeout(
            () => setResultado({ clave, books: buscarLibros({ termino, genero }) }),
            250
        );
        return () => clearTimeout(timer);
    }, [clave, termino, genero]);

    const loading = resultado.clave !== clave;
    return { books: loading ? [] : resultado.books, loading };
}
