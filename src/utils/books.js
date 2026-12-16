// Datos de prueba (mocks) del catálogo de Relatos de Papel.
// Contenido generado con IA (ver docs/IA_LOG.md). Los precios están en soles (S/).
// precioFisico / precioDigital = null  ->  ese formato no existe para el libro.
// stock = unidades del libro físico (el ebook no tiene límite de stock).

export const generos = ["Novela", "Cuento", "Ensayo", "Poesía", "Infantil", "Cómic"];

export const libros = [
    {
        id: 1, titulo: "La sombra del viento", autor: "Carlos Ruiz Zafón", genero: "Novela",
        paginas: 576, anio: 2001, rating: 4.6, precioFisico: 59.9, precioDigital: 34.9, stock: 12,
        descripcion: "Barcelona, 1945. Daniel descubre en el Cementerio de los Libros Olvidados una novela de Julián Carax y se obsesiona con averiguar quién se dedica a destruir toda la obra del autor.",
    },
    {
        id: 2, titulo: "Pedro Páramo", autor: "Juan Rulfo", genero: "Novela",
        paginas: 144, anio: 1955, rating: 4.6, precioFisico: 42.0, precioDigital: 24.9, stock: 20,
        descripcion: "Juan Preciado viaja a Comala en busca de su padre, Pedro Páramo, y encuentra un pueblo habitado por las voces y los ecos de los muertos.",
    },
    {
        id: 3, titulo: "Rayuela", autor: "Julio Cortázar", genero: "Novela",
        paginas: 600, anio: 1963, rating: 4.6, precioFisico: 64.5, precioDigital: 38.0, stock: 8,
        descripcion: "Horacio Oliveira vive entre París y Buenos Aires. La novela puede leerse de corrido o saltando de capítulo en capítulo siguiendo un tablero de dirección.",
    },
    {
        id: 4, titulo: "Ficciones", autor: "Jorge Luis Borges", genero: "Cuento",
        paginas: 224, anio: 1944, rating: 4.6, precioFisico: 47.9, precioDigital: 28.0, stock: 15,
        descripcion: "Cuentos fantásticos sobre laberintos, bibliotecas infinitas, espejos y la naturaleza del tiempo y de la identidad.",
    },
    {
        id: 5, titulo: "El Aleph", autor: "Jorge Luis Borges", genero: "Cuento",
        paginas: 224, anio: 1949, rating: 4.6, precioFisico: 45.0, precioDigital: 27.0, stock: 10,
        descripcion: "Relatos que giran en torno a la eternidad, la memoria y el destino: un punto que contiene todos los puntos del universo, inmortales y duelos a cuchillo.",
    },
    {
        id: 6, titulo: "Los ríos profundos", autor: "José María Arguedas", genero: "Novela",
        paginas: 256, anio: 1958, rating: 4.6, precioFisico: 52.0, precioDigital: 30.0, stock: 9,
        descripcion: "Ernesto, un adolescente criado entre comunidades quechuas y luego interno en un colegio, narra su vida en los Andes del Perú.",
    },
    {
        id: 7, titulo: "Cien años de soledad", autor: "Gabriel García Márquez", genero: "Novela",
        paginas: 471, anio: 1967, rating: 4.8, precioFisico: 68.0, precioDigital: 39.9, stock: 18,
        descripcion: "La saga de la familia Buendía a lo largo de siete generaciones en el pueblo ficticio de Macondo, entre lo cotidiano y lo maravilloso.",
    },
    {
        id: 8, titulo: "La ciudad y los perros", autor: "Mario Vargas Llosa", genero: "Novela",
        paginas: 416, anio: 1963, rating: 4.4, precioFisico: 56.0, precioDigital: 33.0, stock: 7,
        descripcion: "Un grupo de cadetes del Colegio Militar Leoncio Prado, en Lima, enfrenta la violencia, la jerarquía y las reglas no escritas de la vida militar.",
    },
    {
        id: 9, titulo: "Conversación en La Catedral", autor: "Mario Vargas Llosa", genero: "Novela",
        paginas: 640, anio: 1969, rating: 4.3, precioFisico: 72.0, precioDigital: 41.0, stock: 5,
        descripcion: "En un bar de Lima, Santiago y Ambrosio conversan durante horas y reconstruyen la corrupción y el miedo durante la dictadura de Odría.",
    },
    {
        id: 10, titulo: "Aves sin nido", autor: "Clorinda Matto de Turner", genero: "Novela",
        paginas: 224, anio: 1889, rating: 4.1, precioFisico: 38.0, precioDigital: 19.9, stock: 6,
        descripcion: "Considerada la primera novela indigenista del Perú: un matrimonio llega a un pueblo andino y se enfrenta a los abusos contra la población indígena.",
    },
    {
        id: 11, titulo: "Los heraldos negros", autor: "César Vallejo", genero: "Poesía",
        paginas: 120, anio: 1919, rating: 4.5, precioFisico: 35.0, precioDigital: 18.0, stock: 0,
        descripcion: "El primer poemario de Vallejo: dolor, orfandad y duda ante la existencia, con un lenguaje que ya rompe con el modernismo.",
    },
    {
        id: 12, titulo: "Trilce", autor: "César Vallejo", genero: "Poesía",
        paginas: 128, anio: 1922, rating: 4.3, precioFisico: 36.0, precioDigital: 19.0, stock: 11,
        descripcion: "Poemario vanguardista de lenguaje quebrado y neologismos sobre la cárcel, la soledad, la infancia y el tiempo.",
    },
    {
        id: 13, titulo: "Veinte poemas de amor y una canción desesperada", autor: "Pablo Neruda", genero: "Poesía",
        paginas: 96, anio: 1924, rating: 4.7, precioFisico: 34.0, precioDigital: 17.9, stock: 25,
        descripcion: "Poemas amorosos de juventud, entre el deseo, la memoria y el paisaje, que convirtieron a Neruda en un poeta de lectura masiva.",
    },
    {
        id: 14, titulo: "Rimas y leyendas", autor: "Gustavo Adolfo Bécquer", genero: "Poesía",
        paginas: 208, anio: 1871, rating: 4.2, precioFisico: null, precioDigital: 20.0, stock: 0,
        descripcion: "Poemas breves y leyendas en prosa del romanticismo español sobre el amor, el desengaño y el misterio. Disponible solo en formato digital.",
    },
    {
        id: 15, titulo: "El laberinto de la soledad", autor: "Octavio Paz", genero: "Ensayo",
        paginas: 192, anio: 1950, rating: 4.4, precioFisico: 48.0, precioDigital: 28.0, stock: 14,
        descripcion: "Ensayo sobre la identidad del mexicano, su historia y su relación con la soledad, la máscara y la fiesta.",
    },
    {
        id: 16, titulo: "Siete ensayos de interpretación de la realidad peruana", autor: "José Carlos Mariátegui", genero: "Ensayo",
        paginas: 352, anio: 1928, rating: 4.5, precioFisico: 54.0, precioDigital: 31.0, stock: 9,
        descripcion: "Análisis de la economía, la cuestión de la tierra, la educación, la religión y la literatura en el Perú desde una mirada marxista.",
    },
    {
        id: 17, titulo: "Las venas abiertas de América Latina", autor: "Eduardo Galeano", genero: "Ensayo",
        paginas: 456, anio: 1971, rating: 4.5, precioFisico: 58.0, precioDigital: 33.5, stock: 13,
        descripcion: "Historia de la explotación económica del continente desde la conquista europea hasta el siglo XX.",
    },
    {
        id: 18, titulo: "Elogio de la sombra", autor: "Jorge Luis Borges", genero: "Poesía",
        paginas: 144, anio: 1969, rating: 4.4, precioFisico: 40.0, precioDigital: 22.0, stock: 8,
        descripcion: "Poemas y prosas de madurez sobre la ceguera, la vejez, la memoria y la literatura.",
    },
    {
        id: 19, titulo: "El principito", autor: "Antoine de Saint-Exupéry", genero: "Infantil",
        paginas: 96, anio: 1943, rating: 4.8, precioFisico: 36.0, precioDigital: 19.9, stock: 30,
        descripcion: "Un piloto varado en el desierto conoce a un pequeño príncipe de otro planeta que le enseña a mirar lo esencial.",
    },
    {
        id: 20, titulo: "Matilda", autor: "Roald Dahl", genero: "Infantil",
        paginas: 240, anio: 1988, rating: 4.7, precioFisico: 44.0, precioDigital: 25.0, stock: 16,
        descripcion: "Matilda, una niña prodigio con poderes telequinéticos, se enfrenta a sus descuidados padres y a la tiránica directora de su escuela.",
    },
    {
        id: 21, titulo: "Don Quijote de la Mancha", autor: "Miguel de Cervantes", genero: "Novela",
        paginas: 1056, anio: 1605, rating: 4.5, precioFisico: 89.0, precioDigital: 29.9, stock: 4,
        descripcion: "Un hidalgo enloquecido por los libros de caballerías sale al mundo junto a su escudero Sancho Panza para vivir aventuras.",
    },
    {
        id: 22, titulo: "Mafalda 1", autor: "Quino", genero: "Cómic",
        paginas: 128, anio: 1966, rating: 4.7, precioFisico: 46.0, precioDigital: 26.0, stock: 12,
        descripcion: "Tiras de Mafalda, una niña inquieta que cuestiona el mundo, la política y la sopa.",
    },
    {
        id: 23, titulo: "Maus", autor: "Art Spiegelman", genero: "Cómic",
        paginas: 296, anio: 1991, rating: 4.8, precioFisico: 79.0, precioDigital: null, stock: 5,
        descripcion: "Memoria gráfica sobre el Holocausto en la que los judíos son ratones y los nazis gatos, basada en la historia del padre del autor. Solo en formato físico.",
    },
    {
        id: 24, titulo: "Persépolis", autor: "Marjane Satrapi", genero: "Cómic",
        paginas: 352, anio: 2000, rating: 4.6, precioFisico: 74.0, precioDigital: 42.0, stock: 6,
        descripcion: "Autobiografía ilustrada de una niña que crece en Irán durante la Revolución Islámica y luego emigra a Europa.",
    },
    {
        id: 25, titulo: "Cuentos de la selva", autor: "Horacio Quiroga", genero: "Infantil",
        paginas: 160, anio: 1918, rating: 4.3, precioFisico: 37.0, precioDigital: 18.0, stock: 10,
        descripcion: "Relatos de animales de la selva misionera narrados con humor y crudeza.",
    },
    {
        id: 26, titulo: "Crónica de una muerte anunciada", autor: "Gabriel García Márquez", genero: "Novela",
        paginas: 144, anio: 1981, rating: 4.4, precioFisico: 43.0, precioDigital: 24.0, stock: 17,
        descripcion: "La reconstrucción de un crimen que todo el pueblo conocía de antemano y que nadie evitó.",
    },
];

// Busca por título (sin distinguir mayúsculas ni tildes) y, opcionalmente, por género.
const normalizar = (texto) =>
    texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

export function buscarLibros({ termino = "", genero = "" } = {}) {
    const t = normalizar(termino);
    return libros.filter(
        (l) => (!t || normalizar(l.titulo).includes(t)) && (!genero || l.genero === genero)
    );
}

export function obtenerLibro(id) {
    return libros.find((l) => String(l.id) === String(id));
}
