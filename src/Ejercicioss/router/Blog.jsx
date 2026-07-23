import { Routes, Route, Link } from "react-router-dom";

function Inicio() {
  return <h3>Bienvenido al Blog</h3>;
}

function Articulos() {
  return <h3>Lista de artículos</h3>;
}

function Contacto() {
  return <h3>Página de contacto</h3>;
}

function Blog() {
  return (
    <div>
      <h2>Blog Personal</h2>

      <nav>
        <Link to="/">Inicio</Link>{" | "}
        <Link to="/articulos">Artículos</Link>{" | "}
        <Link to="/contacto">Contacto</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/articulos" element={<Articulos />} />
        <Route path="/contacto" element={<Contacto />} />
      </Routes>
    </div>
  );
}

export default Blog;