import './App.css'
import PaginaPeliculaDetalle from './Paginas/PaginaPeliculaDetalle';
import PaginaPrecios from './Paginas/PaginaPrecios';
import PaginaPrincipal from './Paginas/PaginaPrincipal';
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <Routes>
      <Route path="/" element={<PaginaPrincipal />} />
      <Route path="/precios" element={<PaginaPrecios />} />
      <Route path="/pelicula/:id" element={<PaginaPeliculaDetalle />} />
    </Routes>
  );
}

export default App
