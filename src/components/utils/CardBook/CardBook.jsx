import { useNavigate } from "react-router-dom";
import { Button } from "../Button/Button.jsx";
import BookCover from "../BookCover/BookCover.jsx";
import "./CCardBook.css";

// Precio «desde» y formatos disponibles de un libro.
function resumen(libro) {
    const precios = [libro.precioFisico, libro.precioDigital].filter((p) => p !== null);
    const formatos = [libro.precioFisico !== null && "Físico", libro.precioDigital !== null && "Ebook"].filter(Boolean);
    return { desde: Math.min(...precios), formatos: formatos.join(" · "), agotado: libro.precioDigital === null && libro.stock === 0 };
}

// Tarjeta de libro. Solo permite ver el detalle: añadir al carrito se hace desde la vista de libro.
export default function CardBook({ libro }) {
    const navigate = useNavigate();
    const { desde, formatos, agotado } = resumen(libro);

    return (
        <div className="cardBook">
            <BookCover libro={libro} />
            <div className="texto">
                <div className="titulo">{libro.titulo}</div>
                <div className="informacion">
                    {libro.autor}
                    <br />
                    {formatos}{agotado && " · Agotado"}
                </div>
                <div className="opc d-flex justify-content-between align-items-center">
                    <span>S/ {desde.toFixed(2)}</span>
                    <Button onClick={() => navigate(`/catalogo/${libro.id}`)} variant="primary" title={`Ver ${libro.titulo}`}>Ver más</Button>
                </div>
            </div>
        </div>
    );
}
