import { useEffect, useState } from "react";
import { peliculasEnCartelera } from "../Services/getPeliculas";
import Navbar from "../components/Navbar/Navbar";
import PeliculaCard from "../components/PeliculaCard/PeliculaCard";
import Footer from "../components/Footer/Footer";

function PaginaPrincipal() {
  const [peliculas, setPeliculas] = useState([]);
  useEffect(() => {
    peliculasEnCartelera().then(data => setPeliculas(data));
  }, []);

  return (
    <div className="contenedor-pagina-principal">
      <Navbar />

      <h1>CARTELERA</h1>

      <div className="contenedor-peliculas-cards">
        {peliculas?.map(peli => (
          <PeliculaCard key={peli.id} pelicula={peli} />
        ))}
      </div>

      <Footer />
    </div>

  );
}

export default PaginaPrincipal

