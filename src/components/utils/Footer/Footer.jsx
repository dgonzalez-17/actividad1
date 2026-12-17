import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer>
            <div className="container">
                <div className="row">
                    <div className="col-md-5 mb-3">
                        <p className="footerMarca">Relatos de Papel</p>
                        <p>Libros físicos y ebooks de todos los géneros, a un clic de tu puerta.</p>
                    </div>
                    <div className="col-md-3 col-6 mb-3">
                        <h6>Explorar</h6>
                        <Link to="/index">Inicio</Link>
                        <Link to="/catalogo">Catálogo</Link>
                    </div>
                    <div className="col-md-4 col-6 mb-3">
                        <h6>Tu cuenta</h6>
                        <Link to="/perfil">Mi perfil</Link>
                        <Link to="/checkout">Finalizar compra</Link>
                    </div>
                </div>
                <p className="footerCopy">© 2026 Relatos de Papel · Proyecto académico, Desarrollo Web: Full Stack</p>
            </div>
        </footer>
    );
}
