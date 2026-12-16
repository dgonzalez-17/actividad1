import { Link } from "react-router-dom";
import "./GenderBar.css";

const GENEROS = ["Novela", "Ensayo", "Poesía", "Cómic", "Infantil"];

export default function GenderBar({origen}) {
    return (
        <>
        <div className={`container-fluid genero-${origen} p-2`}>
            {GENEROS.map((genero) => (
                <Link key={genero} to={`/catalogo?${new URLSearchParams({ genero })}`}>{genero}</Link>
            ))}
        </div>
        </>
    );
}
