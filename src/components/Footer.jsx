// ============================================================
// Footer.jsx — PIE DE PÁGINA (componente estático)


function Footer() {
    const anio = new Date().getFullYear();

    return (
        <footer className="footer">
        <p>
            © {anio} frutivalle · examen final · ADSO
            santiago chilito
            ficha: 3223899
        </p>
        </footer>
    );
}

export default Footer;
