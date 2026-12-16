import React from "react";
import { Button } from "../Button/Button";
import "./CCardBook.css";
import {useNavigate} from "react-router-dom";

export default function CardBook() {
    const navigate = useNavigate();
    const irACatalogo = (prod) => {
        navigate("/catalogo/" + prod);
    };

    return (
        <div className="cardBook">
            <img src="" title="" />
            <div className="texto">
                <div className="titulo">Mi libro</div>
                <div className="informacion">
                    Autor
                    <br />
                    Formato
                </div>
                <div className="opc d-flex justify-content-between align-items-center">
                    <span>S/ 100.00</span>
                    <Button onClick={() => irACatalogo(1)} variant="primary">Ver más</Button>
                </div>
            </div>
        </div>
    );
}