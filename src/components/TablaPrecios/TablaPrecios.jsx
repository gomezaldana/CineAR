import './TablaPrecios.css'

function TablaPrecios() {

  return (
    <div className="tabla-precios">
        <table>
                <tr>
                    <th>PRECIOS ACTUALES</th>
                    <th>2D</th>
                    <th>3D</th>
                    <th>4D</th>
                </tr>
                <tr>
                    <td>LUNES, MARTES Y MIERCOLES</td>
                    <td>1050</td>
                    <td>1300</td>
                    <td>1550</td>
                </tr>
                <tr>
                    <td>VIERNES, SABADOS Y DOMINGOS</td>
                    <td>1350</td>
                    <td>1500</td>
                    <td>1750</td>
                </tr>
                <tr>
                    <td>JUEVES</td>
                    <td>1250</td>
                    <td>1400</td>
                    <td>1650</td>
                </tr>
                <tr>
                    <td>MENORES Y JUBILADOS</td>
                    <td>800</td>
                    <td>900</td>
                    <td>1000</td>
                </tr>
            </table>
    </div>

  );
}

export default TablaPrecios

