import { useNavigate } from 'react-router-dom';
import './PeliculaCard.css'

function PeliculaCard({ pelicula }) {

    const peli = pelicula
    
    const navigate = useNavigate();

    return (

        <div className='pelicula-card' onClick={() => navigate(`/pelicula/${pelicula.id}`)}>
            <div className="imagen-container">
                <img
                    className='imagen-pelicula-card'
                    src={`https://image.tmdb.org/t/p/w200${peli.poster_path}`}
                    alt={peli.title}
                />

                <div className="overlay">
                    <p>Detalles de la pelicula</p>
                </div>
            </div>

            <h3>{peli.title}</h3>
        </div>

    );
}

export default PeliculaCard


