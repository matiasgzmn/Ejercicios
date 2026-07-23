import { Routes, Route, Link } from "react-router-dom";

const Inicio = () => <h3>Productos</h3>;
const Carrito = () => <h3>Carrito de Compras</h3>;
const Pago = () => <h3>Página de Pago</h3>;

function Tienda() {
  return (
    <div>

      <h2>Tienda Online</h2>

      <nav>
        <Link to="/">Inicio</Link>{" | "}
        <Link to="/carrito">Carrito</Link>{" | "}
        <Link to="/pago">Pago</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/carrito" element={<Carrito />} />
        <Route path="/pago" element={<Pago />} />
      </Routes>

    </div>
  );
}

export default Tienda;