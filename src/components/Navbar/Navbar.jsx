import './Navbar.css'
import logo from '../../Assets/icon.png'
import { useNavigate } from 'react-router-dom';

function Navbar() {

  const navigate = useNavigate();

  return (
    <div className="navbar">
      <button className="boton-navbar " onClick={() => navigate(`/`)} >
        <img src={logo} alt='Logo CineAR' className='boton-logo' />
      </button>
      <div className='grupo-botones'>
        <button className='boton-navbar' onClick={() => navigate(`/`)}>CARTELERA</button>
        <button className='boton-navbar' onClick={() => navigate(`/`)}>CANDYBAR</button>
        <button className='boton-navbar' onClick={() => navigate(`/precios`)}>PRECIOS</button>
        <button className='boton-navbar' onClick={() => navigate(`/`)}>PREGUNTAS FRECUENTES</button>
      </div>
    </div>
  );
}

export default Navbar

