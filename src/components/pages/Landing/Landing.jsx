import React from "react";
import "./Landing.css";
import { Button } from "../../utils/Button/Button";
import GenderBar from "../../utils/GenderBar/GenderBar";
import { Link, useNavigate } from "react-router-dom";

export default function Landing() {
    const navigate = useNavigate();
    const irACatalogo = () => {
        navigate("/catalogo");
    };

    return (
        <>
        <div className="banner">
            <div className="container">
                <div className="row">
                    <div className="texto col-md-8">
                        <span>LIBRERÍA EN LÍNEA</span>
                        <h1>Historias de papel, a un clic de tu puerta</h1>
                        <p>
                            Libros físicos y e-books de todos los géneros.
                            Busca, compra y lee hoy mismo
                        </p>
                        <Link to="/catalogo" className="btn btn-info me-2" title="Explorar catálogo">
                            Explorar catálogo
                        </Link>
                        <Link to="/index" className="btn btn-secondary" title="Ver novedades">
                            Ver novedades
                        </Link>
                    </div>
                    <div className="imagen col-md-4">
                        <img src="banner.png" title="Relatos de papel" />
                    </div>
                </div>
            </div>
        </div>
        <div className="container opciones">
            <div className="row">
                <div className="col-md-3 col-xs-2">
                    <div className= "box">
                        <h3>Envío a todo el país</h3>
                        Seguimiento de tu pedido desde la cuenta, paso a paso.
                    </div>
                </div>
                <div className="col-md-3 col-xs-2">
                    <div className= "box">
                        <h3>Ebooks al instante</h3>
                        Compra y descarga en el momento, sin esperas.
                    </div>
                </div>
                <div className="col-md-3 col-xs-2">
                    <div className= "box">
                        <h3>Pago seguro</h3>
                        Tarjeta, PayPal, Apple Pay y Google Pay.
                    </div>
                </div>
                <div className="col-md-3 col-xs-2">
                    <div className= "box">
                        <h3>Reseñas moderadas</h3>
                        Opiniones de lectores con compra verificada.
                    </div>
                </div>
            </div>
        </div>
        <div className="container genero">
            <h3>Explorar por género</h3>
            <GenderBar origen="landing" />
        </div>
        <div className="container-fluid catalogo">
            <h3>Encuentra tu próximo libro</h3>
            <Button onClick={irACatalogo} variant="secondary" title="Ir a catálogo">Ir a catálogo</Button>
        </div>
        </>
    );
}