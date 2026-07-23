import { useEffect, useState } from "react";

function Clima() {
  const [ciudad, setCiudad] = useState("Coyhaique");
  const [clima, setClima] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    setCargando(true);

    const temporizador = setTimeout(() => {
      setClima({
        ciudad,
        temperatura: 8,
        estado: "Nublado",
      });

      setCargando(false);
    }, 1000);

    return () => clearTimeout(temporizador);
  }, [ciudad]);

  return (
    <div>
      <h2>App del Clima</h2>

      <select value={ciudad} onChange={(e) => setCiudad(e.target.value)}>
        <option>Coyhaique</option>
        <option>Santiago</option>
        <option>Temuco</option>
      </select>

      {cargando ? (
        <p>Cargando clima...</p>
      ) : (
        <div>
          <h3>{clima.ciudad}</h3>
          <p>Temperatura: {clima.temperatura} °C</p>
          <p>Estado: {clima.estado}</p>
        </div>
      )}
    </div>
  );
}

export default Clima;