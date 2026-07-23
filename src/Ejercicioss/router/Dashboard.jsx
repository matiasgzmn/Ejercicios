import { Routes, Route, Link } from "react-router-dom";

const Inicio = () => <h3>Inicio Dashboard</h3>;
const Perfil = () => <h3>Perfil</h3>;
const Configuracion = () => <h3>Configuración</h3>;

function Dashboard() {
  return (
    <div>

      <h2>Dashboard</h2>

      <nav>
        <Link to="/">Inicio</Link>{" | "}
        <Link to="/perfil">Perfil</Link>{" | "}
        <Link to="/configuracion">Configuración</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/perfil" element={<Perfil />} />
        <Route path="/configuracion" element={<Configuracion />} />
      </Routes>

    </div>
  );
}

export default Dashboard;