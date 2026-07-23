import { useEffect, useState } from "react";

function Pomodoro() {
  const [segundos, setSegundos] = useState(10);
  const [activo, setActivo] = useState(false);

  useEffect(() => {
    if (!activo || segundos <= 0) return;

    const intervalo = setInterval(() => {
      setSegundos((actual) => actual - 1);
    }, 1000);

    return () => clearInterval(intervalo);
  }, [activo, segundos]);

  useEffect(() => {
    if (segundos === 0) {
      setActivo(false);
      alert("¡Tiempo terminado!");
    }
  }, [segundos]);

  const minutos = Math.floor(segundos / 60);
  const resto = segundos % 60;

  const reiniciar = () => {
    setActivo(false);
    setSegundos(10);
  };

  return (
    <div>
      <h2>Pomodoro Timer</h2>

      <h1>
        {String(minutos).padStart(2, "0")}:
        {String(resto).padStart(2, "0")}
      </h1>

      <button onClick={() => setActivo(true)}>Iniciar</button>
      <button onClick={() => setActivo(false)}>Pausar</button>
      <button onClick={reiniciar}>Reiniciar</button>
    </div>
  );
}

export default Pomodoro;