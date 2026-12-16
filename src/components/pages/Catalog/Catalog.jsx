import React from "react";
import "./Catalog.css";
import CardBook from "../../utils/CardBook/CardBook.jsx";
import {Link} from "react-router-dom";

export default function Catalog() {
    return (
        <>
            <div className="container buscador">
                <div className="breadCrumbs">Breadcrumbs</div>
                <div className="row">
                    <div className="col-6 resultados">
                        10 resultados
                    </div>
                    <div className="col-6 orden text-end">
                        Ordenamiento
                    </div>
                    <div className="col-md-3 col-xs-5">
                        Menu
                    </div>
                    <div className="col-md-9 col-xs-7">
                        <div className="container-fluid">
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
                            <div className="row paginacion">
                                <Link to="/catalogo?pag=1" className="btn btn-primary">1</Link>
                                <Link to="/catalogo?pag=2" className="btn btn-secondary">2</Link>
                                <Link to="/catalogo?pag=3" className="btn btn-secondary">3</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}