import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import TablaPrecios from "../components/TablaPrecios/TablaPrecios";

function PaginaPrecios() {

    return (
        <div className="contenedor-pagina-precios">
            <Navbar />

            <hr />

            <h1>PRECIOS</h1>
            <TablaPrecios/>

            <Footer />
        </div>

    );
}

export default PaginaPrecios

