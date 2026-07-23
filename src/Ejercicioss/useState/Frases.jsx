import { useState } from "react";

function Frases() {
  const frases = [
    "Nunca dejes de aprender.",
    "La práctica hace al maestro.",
    "Cada error es una oportunidad.",
    "Paso a paso también se avanza.",
  ];

  const [frase, setFrase] = useState(frases[0]);

  const cambiarFrase = () => {
    const indice = Math.floor(Math.random() * frases.length);
    setFrase(frases[indice]);
  };

  return (
    <div>
      <h2>Generador de Frases</h2>
      <p>{frase}</p>
      <button onClick={cambiarFrase}>Nueva frase</button>
    </div>
  );
}

export default Frases;