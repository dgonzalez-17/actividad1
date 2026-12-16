import { Link } from "react-router-dom";

export default  function Header() {
    return (
        <>
        <section className="container-fluid header p-2 d-flex align-items-center gap-3">
            <div className="logo">
                <Link to="/index">
                    <img src="logo.png" alt="Relatos de papel" />
                </Link>
            </div>
            <div className="buscador flex-grow-1">
                Buscador 
            </div>
            <div className="menu d-flex align-items-center gap-3">
                <div className="idioma">Es</div>
                <div className="cuenta">Mi cuenta</div>
                <div className="shortCart">Carrito</div>
            </div>
        </section>
        </>
    );
}