import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getPeliculaPorID } from "../Services/getPeliculaPorID";
import { getTrailerPorID } from "../Services/getTrailerPorID";

function PaginaPeliculaDetalle() {
    const { id } = useParams();
    const [trailer, setTrailer] = useState([])
    const [pelicula, setPelicula] = useState([])

    useEffect(() => {
        getPeliculaPorID(id).then(data => setPelicula(data));
        getTrailerPorID(id).then(data => setTrailer(data));
    }, [id]);
    if (!pelicula & !trailer) return <p>Cargando...</p>;

    return (
        <div>
            <Navbar />
            <div className="contenedor-pagina-pelicula-detalle">
                <div className="contenedor-informacion-pelicula">
                    <h1>{pelicula.title}</h1>
                    <h3>{pelicula.overview}</h3>
                    <h3>Duración: {pelicula.runtime} min</h3>
                    {pelicula.genres?.map(genero => (
                        <p key={genero.name}>{genero.name}</p>
                    ))}
                </div>
            </div>
            <img src={`https://image.tmdb.org/t/p/w200${pelicula.poster_path}`} alt="" />

            <Footer />
        </div>
    );


}

export default PaginaPeliculaDetalle