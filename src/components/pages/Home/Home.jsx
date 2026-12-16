import { useBooks } from "../../../hooks/useBook.js";
import "./Home.css";
import GenderBar from "../../utils/GenderBar/GenderBar";
import CardBook from "../../utils/CardBook/CardBook";
import {Link} from "react-router-dom";

export default function Home() {
    const { books } = useBooks();
    const recomendados = [...books].sort((a, b) => b.rating - a.rating).slice(0, 4);

    return (
        <>
        <GenderBar origen="header" />
        <div className="slider">
            <div className="container">
                <div className="box">
                    <div className="texto">
                        <span>Novedades diciembre</span>
                        <h2>Tu próxima historia empieza aquí</h2>
                        <p>
                            Libros físicos y ebooks de lectura inmediata, con envío a tu puerta
                        </p>
                        <Link className="btn btn-secondary" to="/catalogo" title="Ver novedades">
                            Ver catálogo
                        </Link>
                    </div>
                </div>
            </div>
        </div>
        <div className="container">
            <h3>Recomendaciones para tí</h3>
            <div className="row">
                {recomendados.map((libro) => (
                    <div className="col-md-3 col-6" key={libro.id}>
                        <CardBook libro={libro} />
                    </div>
                ))}
            </div>
        </div>
        </>
    );
}