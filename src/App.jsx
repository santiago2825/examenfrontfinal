
import { Routes, Route } from 'react-router-dom';

// Layout general (estructura estática de la página)
import Layout from './layouts/Layout.jsx';

import Inicio from './pages/Inicio.jsx';


function App() {
  return (
    <Routes>
      {/* Ruta padre: el Layout siempre se ve; su Outlet cambia */}
      <Route path="/" element={<Layout />}>
        {/* index = lo que se muestra en "/" exactamente */}
        <Route index element={<Inicio />} />
      </Route>
    </Routes>
  );
}

export default App;
