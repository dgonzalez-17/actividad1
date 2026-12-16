import { Link } from "react-router-dom";
import "./GenderBar.css";

export default function GenderBar({origen}) {
    return (
        <>
        <div className={`container-fluid genero-${origen} p-2`}>
            <Link to="/">Novela</Link>
            <Link to="/">Ensayo</Link>
            <Link to="/">Poesía</Link>
            <Link to="/">Cómic</Link>
            <Link to="/">Infantil</Link>
        </div>
        </>
    );
}