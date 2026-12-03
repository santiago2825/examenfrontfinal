
import { Routes, Route, Navigate } from 'react-router-dom';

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
      <Route path="/" element={<Layout />}>
        <Route index element={<Inicio />} />

        <Route path="vitrina" element={<SectionCatalogo />}>
          <Route index element={<ProductosFetch />} />
          <Route path="axios" element={<Productosaxios />} />
        </Route>

        <Route path="compras" element={<SectionCompras />}>
          <Route index element={<Carrito />} />
          <Route path="pedido" element={<Resumen />} />
        </Route>

        {/* Rutas antiguas, conservadas como alias */}
        <Route path="catalogo" element={<Navigate to="/vitrina" replace />} />
        <Route path="catalogo/axios" element={<Navigate to="/vitrina/axios" replace />} />
        <Route path="compras/resumen" element={<Navigate to="/compras/pedido" replace />} />

        <Route path="*" element={<Noencontrado />} />
      </Route>
    </Routes>
  );
}

export default App;
