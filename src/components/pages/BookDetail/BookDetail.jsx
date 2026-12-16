import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../../../context/cart/CartContext.jsx";
import { useBook } from "../../../hooks/useBook.js";
import { Button } from "../../utils/Button/Button.jsx";
import BookCover from "../../utils/BookCover/BookCover.jsx";
import "./BookDetail.css";

const dinero = (n) => `S/ ${n.toFixed(2)}`;

// Formatos disponibles del libro, con su precio y si se pueden comprar ahora.
function formatosDe(libro) {
    const formatos = [];
    if (libro.precioFisico !== null) {
        formatos.push({
            tipo: "fisico", etiqueta: "Libro físico", precio: libro.precioFisico,
            disponible: libro.stock > 0,
            nota: libro.stock > 0 ? `En stock (${libro.stock} unidades)` : "Agotado",
        });
    }
    if (libro.precioDigital !== null) {
        formatos.push({
            tipo: "digital", etiqueta: "Ebook", precio: libro.precioDigital,
            disponible: true, nota: "Descarga inmediata",
        });
    }
    return formatos;
}

export default function BookDetail() {
    const { bookId } = useParams();
    const { book, loading } = useBook(bookId);
    const { agregarItem } = useCart();
    const [tipoElegido, setTipoElegido] = useState(null);
    const [mensaje, setMensaje] = useState("");

    if (loading) {
        return <div className="container bookDetail">Cargando libro…</div>;
    }
    if (!book) {
        return (
            <div className="container bookDetail">
                <h2>Libro no encontrado</h2>
                <Link to="/catalogo" className="btn btn-secondary">Volver al catálogo</Link>
            </div>
        );
    }

    const formatos = formatosDe(book);
    const formato =
        formatos.find((f) => f.tipo === tipoElegido && f.disponible) ??
        formatos.find((f) => f.disponible);

    // Único punto de la aplicación desde el que se añade un libro al carrito.
    const anadirAlCarrito = () => {
        agregarItem({
            id: `${book.id}-${formato.tipo}`,
            libroId: book.id,
            titulo: book.titulo,
            autor: book.autor,
            tipo: formato.tipo,
            formato: formato.etiqueta,
            precio: formato.precio,
        });
        setMensaje(`«${book.titulo}» (${formato.etiqueta}) se añadió al carrito.`);
    };

    return (
        <div className="container bookDetail">
            <nav className="breadCrumbs mb-3">
                <Link to="/index">Inicio</Link> / <Link to="/catalogo">Catálogo</Link> / {book.titulo}
            </nav>
            <div className="row">
                <div className="col-md-4 mb-4">
                    <BookCover libro={book} />
                </div>
                <div className="col-md-8">
                    <h1>{book.titulo}</h1>
                    <p className="autor">
                        {book.autor} · {book.genero} · {book.paginas} páginas · {book.anio}
                    </p>
                    <p>★ {book.rating.toFixed(1)} de 5</p>

                    <h5 className="mt-4">Formato</h5>
                    {formatos.map((f) => (
                        <label
                            key={f.tipo}
                            className={`formato d-flex justify-content-between align-items-center ${f.disponible ? "" : "agotado"}`}
                        >
                            <span>
                                <input
                                    type="radio"
                                    name="formato"
                                    className="me-2"
                                    disabled={!f.disponible}
                                    checked={formato?.tipo === f.tipo}
                                    onChange={() => setTipoElegido(f.tipo)}
                                />
                                {f.etiqueta} · <small>{f.nota}</small>
                            </span>
                            <strong>{dinero(f.precio)}</strong>
                        </label>
                    ))}

                    <div className="d-flex align-items-center gap-3 mt-3">
                        <span className="precio">{formato ? dinero(formato.precio) : "—"}</span>
                        <Button onClick={anadirAlCarrito} disabled={!formato} title="Añadir al carrito">
                            {formato ? "Añadir al carrito" : "No disponible"}
                        </Button>
                    </div>
                    {mensaje && <div className="alert alert-success mt-3" role="status">{mensaje}</div>}

                    <h5 className="mt-4">Descripción</h5>
                    <p>{book.descripcion}</p>
                </div>
            </div>
        </div>
    );
}
