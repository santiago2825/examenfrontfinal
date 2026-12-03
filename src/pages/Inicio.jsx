// en la pagina de inicio se muestra dos trajetas de vitrina 
// y la segunda trajeta de canasta
import { useNavigate } from 'react-router-dom';
import icono2 from "../assets/icono2.jpg";
import compras from "../assets/compras.webp";

const Inicio = () => {
    const navigate = useNavigate();
    return (
        <div className="inicio">
        <h2 className="inicio__titulo">Bienvenido a frutivale</h2>
        <p className="inicio__texto">
            Explora productos reales traídos desde APIs libres, agrégalos a tu
            carrito y revisa el resumen de tu compra.
        </p>

        <div className="inicio__tarjetas">
            {/* Tarjeta de la Section 1 */}
            <article className="tarjeta-inicio">
            <img src={icono2} alt="Vista previa del catálogo" />
            <h3>Catálogo</h3>
            <button
                type="button"
                className="btn btn--primario"
                onClick={() => navigate('/vitrina')}
            >
                Ver vitrina
            </button>
            </article>

            {/* Tarjeta de la Section 2 */}
            <article className="tarjeta-inicio">
            <img src={compras} alt="Vista previa del carrito" />
            <h3>Mis canasta</h3>
            <button
                type="button"
                className="btn btn--secundario"
                onClick={() => navigate('/compras')}
            >
                Ir a mi canasta
            </button>
            </article>
        </div>
        </div>
    );
}

export default Inicio
