import { useState } from "react";

function Buscador() {

  const productos = [
    "Café",
    "Té",
    "Chocolate",
    "Capuccino",
    "Latte"
  ];

  const [buscar, setBuscar] = useState("");

  const resultado = productos.filter((p) =>
    p.toLowerCase().includes(buscar.toLowerCase())
  );

  return (
    <div>

      <h2>Buscador</h2>

      <input
        placeholder="Buscar..."
        value={buscar}
        onChange={(e) => setBuscar(e.target.value)}
      />

      <ul>
        {resultado.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

    </div>
  );
}

export default Buscador;