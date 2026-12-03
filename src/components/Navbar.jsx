
import { useNavigate, useLocation } from 'react-router-dom';

// Arreglo de configuración: así no repetimos 4 veces el mismo botón.
//  - exacta: true  -> activo solo si la URL es exactamente esa ruta
//  - exacta: false -> activo también en sus sub-rutas (/catalogo/axios)
    const BOTONES = [
    { texto: 'Inicio', icono: '🏠', ruta: '/', exacta: true },
    { texto: 'vitrina', icono: '🛍️', ruta: '/vitrina', exacta: false },
    { texto: 'mi canasta', icono: '🛒', ruta: '/compras', exacta: true },
    { texto: 'mi pedido', icono: '🧾', ruta: '/compras/pedido', exacta: true },
    ];

function Navbar() {
    const navigate = useNavigate(); 
    const { pathname } = useLocation(); 

  // Decide si un botón debe verse como "activo"
    const estaActivo = (boton) =>
    boton.exacta ? pathname === boton.ruta : pathname.startsWith(boton.ruta);

    return (
        <nav className="navbar" aria-label="Navegación principal">
        {BOTONES.map((boton) => (
            <button
            key={boton.ruta}
            type="button"
            // Clase base + clase de estado activo (CSS puro)
            className={`navbar__btn ${estaActivo(boton) ? 'navbar__btn--activo' : ''}`}
            onClick={() => navigate(boton.ruta)}
            >
            <span aria-hidden="true">{boton.icono}</span> {boton.texto}
            </button>
        ))}
        </nav>
    );
}

export default Navbar;
