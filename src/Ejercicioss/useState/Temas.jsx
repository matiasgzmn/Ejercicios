import { useState } from "react";

function Temas() {
  const [oscuro, setOscuro] = useState(false);

  const estilos = {
    backgroundColor: oscuro ? "#222" : "#ffffff",
    color: oscuro ? "#ffffff" : "#222",
    padding: "30px",
    borderRadius: "10px",
    minHeight: "250px",
  };

  return (
    <div style={estilos}>
      <h2>Cambio de Tema</h2>

      <p>
        Tema actual: {oscuro ? "Oscuro" : "Claro"}
      </p>

      <button onClick={() => setOscuro(!oscuro)}>
        Cambiar tema
      </button>
    </div>
  );
}

export default Temas;