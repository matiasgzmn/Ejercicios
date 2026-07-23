import { useEffect, useState } from "react";

function Chat() {
  const [mensajes, setMensajes] = useState([
    "Bienvenido al chat",
  ]);

  useEffect(() => {
    const mensajesAutomaticos = [
      "Hola, ¿cómo estás?",
      "Este mensaje apareció automáticamente",
      "React está funcionando correctamente",
    ];

    let indice = 0;

    const intervalo = setInterval(() => {
      if (indice < mensajesAutomaticos.length) {
        setMensajes((anteriores) => [
          ...anteriores,
          mensajesAutomaticos[indice],
        ]);

        indice++;
      }
    }, 3000);

    return () => clearInterval(intervalo);
  }, []);

  return (
    <div>
      <h2>Chat en Tiempo Real</h2>

      <div>
        {mensajes.map((mensaje, index) => (
          <p key={index}>💬 {mensaje}</p>
        ))}
      </div>
    </div>
  );
}

export default Chat;