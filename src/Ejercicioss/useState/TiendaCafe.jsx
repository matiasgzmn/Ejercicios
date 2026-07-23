import { useState } from "react";

function TiendaCafe() {
  const [cantidad, setCantidad] = useState(1);

  const precio = 2500;

  return (
    <div>
      <h2>Tienda de Café ☕</h2>

      <input
        type="number"
        min="1"
        value={cantidad}
        onChange={(e) => setCantidad(e.target.value)}
      />

      <h3>Total: ${cantidad * precio}</h3>
    </div>
  );
}

export default TiendaCafe;