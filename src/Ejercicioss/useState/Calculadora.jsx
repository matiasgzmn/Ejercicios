import { useState } from "react";

function Calculadora() {
  const [n1, setN1] = useState("");
  const [n2, setN2] = useState("");
  const [resultado, setResultado] = useState(0);

  return (
    <div>
      <h2>Calculadora Simple</h2>

      <input
        type="number"
        placeholder="Número 1"
        value={n1}
        onChange={(e) => setN1(e.target.value)}
      />

      <input
        type="number"
        placeholder="Número 2"
        value={n2}
        onChange={(e) => setN2(e.target.value)}
      />

      <br /><br />

      <button onClick={() => setResultado(Number(n1) + Number(n2))}>+</button>

      <button onClick={() => setResultado(Number(n1) - Number(n2))}>-</button>

      <button onClick={() => setResultado(Number(n1) * Number(n2))}>×</button>

      <button onClick={() => setResultado(Number(n1) / Number(n2))}>÷</button>

      <h3>Resultado: {resultado}</h3>
    </div>
  );
}

export default Calculadora;