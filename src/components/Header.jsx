// el componente header es para mostra el titulo de la tienda y tambien el modo carrito
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import icono from "../assets/icono.webp";
import { useCarritoStore } from "../store/useCarritoStore.js";

function Header() {
    const navigate = useNavigate();
    const totalUnidades = useCarritoStore((state) =>
        state.productos.reduce((acumulado, p) => acumulado + p.cantidad, 0),
    );
    //usamos el el hooks de useeffect para mostrar el nombre el titulo en la pestaña del navegador
    useEffect(() => {
        document.title =
        totalUnidades > 0 ? `(${totalUnidades}) frutivalle` : "frutivalle";
    }, [totalUnidades]);

    return (
        <header className="header">
        <div className="header__marca">
            <img src={icono} alt="Logo de Market SENA" className="header__logo" />
            <div>
            <h1 className="header__titulo">frutiValle</h1>
            <p className="header__lema">fruteria en linea</p>
            </div>
        </div>

        {/* Botón del carrito: navega a /compras y muestra el contador */}
        <button
            type="button"
            className="header__carrito"
            onClick={() => navigate("/compras")}
            aria-label={`Ver carrito, ${totalUnidades} productos`}
        >
            🛒
            {/* Solo mostramos la burbuja si hay productos */}
            {totalUnidades > 0 && (
            <span className="header__burbuja">{totalUnidades}</span>
            )}
        </button>
        </header>
    );
}

export default Header;
