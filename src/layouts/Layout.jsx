// hacemos un layout para tener la estructura de la pagina y asi poder renderizar las vistas
import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Layout = () => {
    return (
        <div className="app">
        <Header />
        <Navbar />

      {/* Contenido que cambia según la URL */}
        <main className="contenido">
        <Outlet />
        </main>

        <Footer />
    </div>
    )
}

export default Layout
