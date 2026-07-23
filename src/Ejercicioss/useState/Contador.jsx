import { useState } from "react";

function Contador() {
  const [contador, setContador] = useState(0);

  return (
    <div>
      <h2>Contador Interactivo</h2>

      <h1>{contador}</h1>

      <button onClick={() => setContador(contador + 1)}>
        +
      </button>

      <button onClick={() => setContador(contador - 1)}>
        -
      </button>

      <button onClick={() => setContador(0)}>
        Reiniciar
      </button>
    </div>
  );
}

export default Contador;