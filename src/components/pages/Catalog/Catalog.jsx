import { Link, useSearchParams } from "react-router-dom";
import "./Catalog.css";
import CardBook from "../../utils/CardBook/CardBook.jsx";
import { useBooks } from "../../../hooks/useBook.js";
import { generos } from "../../../utils/books.js";

const POR_PAGINA = 12;
const precioDesde = (l) => Math.min(...[l.precioFisico, l.precioDigital].filter((p) => p !== null));
const ORDENES = {
    relevancia: { etiqueta: "Relevancia", fn: null },
    precioAsc: { etiqueta: "Precio: menor a mayor", fn: (a, b) => precioDesde(a) - precioDesde(b) },
    precioDesc: { etiqueta: "Precio: mayor a menor", fn: (a, b) => precioDesde(b) - precioDesde(a) },
    titulo: { etiqueta: "Título (A-Z)", fn: (a, b) => a.titulo.localeCompare(b.titulo, "es") },
};

export default function Catalog() {
    const [params, setParams] = useSearchParams();
    const q = params.get("q") ?? "";
    const genero = params.get("genero") ?? "";
    const orden = ORDENES[params.get("orden")] ? params.get("orden") : "relevancia";

    const { books, loading } = useBooks({ termino: q, genero });

    const ordenados = ORDENES[orden].fn ? [...books].sort(ORDENES[orden].fn) : books;
    const paginas = Math.max(1, Math.ceil(ordenados.length / POR_PAGINA));
    const pagina = Math.min(Math.max(parseInt(params.get("pag"), 10) || 1, 1), paginas);
    const visibles = ordenados.slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA);

    const paginasPorBloque = 10;
    const inicioBloque = Math.floor((pagina - 1) / paginasPorBloque) * paginasPorBloque + 1;
    const finBloque = Math.min(inicioBloque + paginasPorBloque - 1, paginas);
    const paginasVisibles = Array.from( { length: finBloque - inicioBloque + 1 }, (_, i) => inicioBloque + i );

    // Construye una URL del catálogo cambiando solo los parámetros indicados.
    const enlace = (cambios) => {
        const p = new URLSearchParams(params);
        Object.entries(cambios).forEach(([k, v]) => (v ? p.set(k, v) : p.delete(k)));
        const s = p.toString();
        return s ? `/catalogo?${s}` : "/catalogo";
    };

    const cambiarOrden = (valor) => {
        const p = new URLSearchParams(params);
        if (valor === "relevancia") p.delete("orden"); else p.set("orden", valor);
        p.delete("pag");
        setParams(p);
    };

    return (
        <div className="container buscador">
            <nav className="breadCrumbs py-3">
                <Link to="/index">Inicio</Link> / <Link to="/catalogo">Catálogo</Link>
                {genero && <> / {genero}</>}
                {q && <> / Resultados para «{q}»</>}
            </nav>
            <div className="row">
                <div className="col-6 resultados">
                    {loading ? "Buscando…" : `${ordenados.length} resultado${ordenados.length === 1 ? "" : "s"}`}
                </div>
                <div className="col-6 orden text-end">
                    <label className="me-2" htmlFor="orden">Ordenar por</label>
                    <select
                        id="orden"
                        value={orden}
                        onChange={(e) => cambiarOrden(e.target.value)}
                    >
                        {Object.entries(ORDENES).map(([clave, { etiqueta }]) => (
                            <option key={clave} value={clave}>{etiqueta}</option>
                        ))}
                    </select>
                </div>
                <div className="col-md-3 mb-3">
                    <div className="listaGenero">
                        <h5>Género</h5>
                        <div className="d-flex flex-column">
                            <Link to={enlace({ genero: "", pag: "" })} className={genero === "" ? "fw-bold" : ""}>Todos</Link>
                            {generos.map((g) => (
                                <Link key={g} to={enlace({ genero: g, pag: "" })} className={genero === g ? "fw-bold" : ""}>{g}</Link>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="col-md-9">
                    {!loading && ordenados.length === 0 ? (
                        <div className="alert alert-warning" role="status">
                            No hay libros que coincidan con tu búsqueda.{" "}
                            <Link to="/catalogo">Quitar filtros</Link>
                        </div>
                    ) : (
                        <div className="container-fluid">
                            <div className="row">
                                {visibles.map((libro) => (
                                    <div className="col-md-3 col-6" key={libro.id}>
                                        <CardBook libro={libro} />
                                    </div>
                                ))}
                            </div>
                            {paginas > 1 && (
                                <div className="row paginacion">
                                    {pagina > 1 && ( <Link to={enlace({ pag: pagina - 1 === 1 ? "" : String(pagina - 1) })} className="btn btn-secondary" > Anterior </Link> )}
                                    {paginasVisibles.map((n) => (
                                        <Link key={n} to={enlace({ pag: n === 1 ? "" : String(n) })} className={`btn ${n === pagina ? "btn-primary" : "btn-secondary"}`}>
                                            {n}
                                        </Link>
                                    ))}
                                    {pagina < paginas && ( <Link to={enlace({ pag: String(pagina + 1) })} className="btn btn-secondary" > Siguiente </Link> )}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
