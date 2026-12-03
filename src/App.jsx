
import { Routes, Route } from 'react-router-dom';

// Layout general (estructura estática de la página)
import Layout from './layouts/Layout.jsx';
import Inicio from './pages/Inicio.jsx';
import Carrito from './pages/Carrito.jsx';
import Noencontrado from './pages/Noencontrado.jsx';
import Productosaxios from './pages/Productosaxios.jsx';
import ProductosFetch from './pages/ProductosFetch.jsx';
import Resumen from './pages/Resumen.jsx';
import SectionCompras from './Section/SectionCompras.jsx';
import SectionCatalogo from './Section/SectionCatalogos.jsx';


function App() {
  return (
    <Routes>
      {/* Ruta padre: el Layout siempre se ve; su Outlet cambia */}
      <Route path="/" element={<Layout />}>
        {/* index = lo que se muestra en "/" exactamente */}
        <Route index element={<Inicio />} />
      </Route>
      {/* seccion de compras */}
      <Route path="catalogo" element={<SectionCatalogo />}>
          <Route index element={<ProductosFetch />} />
          <Route path="axios" element={<Productosaxios />} />
        </Route>
        {/* ---------- SECTION 2: COMPRAS ---------- */}
        <Route path="compras" element={<SectionCompras />}>
          <Route index element={<Carrito />} />
          <Route path="resumen" element={<Resumen />} />
          {/* pagina no encontrado */}
          <Route path="*" element={<Noencontrado />} />
        </Route>
    </Routes>
  );
}

export default App;
