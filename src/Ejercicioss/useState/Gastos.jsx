import { useState } from "react";

function Gastos() {
  const [nombre, setNombre] = useState("");
  const [monto, setMonto] = useState("");
  const [gastos, setGastos] = useState([]);

  const agregarGasto = () => {
    if (nombre.trim() === "" || monto === "") return;

    setGastos([
      ...gastos,
      {
        id: Date.now(),
        nombre,
        monto: Number(monto),
      },
    ]);

    setNombre("");
    setMonto("");
  };

  const total = gastos.reduce((suma, gasto) => suma + gasto.monto, 0);

  return (
    <div>
      <h2>Control de Gastos</h2>

      <input
        placeholder="Nombre del gasto"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />

      <input
        type="number"
        placeholder="Monto"
        value={monto}
        onChange={(e) => setMonto(e.target.value)}
      />

      <button onClick={agregarGasto}>Agregar</button>

      <ul>
        {gastos.map((gasto) => (
          <li key={gasto.id}>
            {gasto.nombre}: ${gasto.monto}
          </li>
        ))}
      </ul>

      <h3>Total: ${total}</h3>
    </div>
  );
}

export default Gastos;