import React from "react";
import "./Home.css";
import GenderBar from "../../utils/GenderBar/GenderBar";
import { Button } from "../../utils/Button/Button";
import CardBook from "../../utils/CardBook/CardBook";
import {Link} from "react-router-dom";

export default function Home() {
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
                <div className="col-md-3 col-xs-12">
                    <CardBook />
                </div>
                <div className="col-md-3 col-xs-12">
                    <CardBook />
                </div>
                <div className="col-md-3 col-xs-12">
                    <CardBook />
                </div>
                <div className="col-md-3 col-xs-12">
                    <CardBook />
                </div>
            </div>
        </div>
        </>
    );
}