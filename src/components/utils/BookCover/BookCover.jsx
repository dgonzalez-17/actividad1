import "./BookCover.css";

// Portada de prueba: no hay imágenes reales, así que se dibuja un bloque con el título.
export default function BookCover({ libro }) {
    return (
        <div className={`bookCover genero-${libro.genero.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")}`}>
            <span className="bookCoverTitulo">{libro.titulo}</span>
            <span className="bookCoverAutor">{libro.autor}</span>
        </div>
    );
}
