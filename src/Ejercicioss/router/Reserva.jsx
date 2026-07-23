import { Routes, Route, Link } from "react-router-dom";

const Paso1 = () => <h3>Destino</h3>;
const Paso2 = () => <h3>Fecha</h3>;
const Paso3 = () => <h3>Confirmación</h3>;

function Reserva() {
  return (
    <div>

      <h2>Reserva de Viajes</h2>

      <nav>
        <Link to="/">Destino</Link>{" | "}
        <Link to="/fecha">Fecha</Link>{" | "}
        <Link to="/confirmacion">Confirmación</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Paso1 />} />
        <Route path="/fecha" element={<Paso2 />} />
        <Route path="/confirmacion" element={<Paso3 />} />
      </Routes>

    </div>
  );
}

export default Reserva;