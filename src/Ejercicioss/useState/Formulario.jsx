import { useState } from "react";

function Formulario() {
  const [nombre, setNombre] = useState("");

  return (
    <div>
      <h2>Registro de Usuario</h2>

      <input
        type="text"
        placeholder="Escribe tu nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />

      <h3>Bienvenido: {nombre}</h3>
    </div>
  );
}

export default Formulario;