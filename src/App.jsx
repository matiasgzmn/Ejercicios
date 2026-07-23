import { useState } from "react";
import Contador from "./ejercicioss/useState/Contador";
import "./App.css";
import Formulario from "./ejercicioss/useState/Formulario";
import ListaTareas from "./ejercicioss/useState/ListaTareas";
import Conversor from "./ejercicioss/useState/Conversor";
import Calculadora from "./ejercicioss/useState/Calculadora";
import TiendaCafe from "./ejercicioss/useState/TiendaCafe";
import Buscador from "./ejercicioss/useState/Buscador";
import Frases from "./ejercicioss/useState/Frases";
import Gastos from "./ejercicioss/useState/Gastos";
import Temas from "./ejercicioss/useState/Temas";
import Clima from "./ejercicioss/useEffect/Clima";
import Chat from "./ejercicioss/useEffect/Chat";
import Pomodoro from "./ejercicioss/useEffect/Pomodoro";
import Noticias from "./ejercicioss/useEffect/Noticias";
import Blog from "./ejercicioss/router/Blog";
import Tienda from "./ejercicioss/router/Tienda";
import Dashboard from "./ejercicioss/router/Dashboard";
import Reserva from "./ejercicioss/router/Reserva";

function App() {
  const [ejercicio, setEjercicio] = useState("");

  return (
    <div className="app">
      <h1>🚀 18 Ejercicios de React</h1>

      <div className="menu">

        <h2>📘 useState</h2>

        <button onClick={() => setEjercicio("1")}>1. Contador</button>
        <button onClick={() => setEjercicio("2")}>2. Formulario</button>
        <button onClick={() => setEjercicio("3")}>3. Lista de tareas</button>
        <button onClick={() => setEjercicio("4")}>4. Conversor</button>
        <button onClick={() => setEjercicio("5")}>5. Calculadora</button>
        <button onClick={() => setEjercicio("6")}>6. Tienda Café</button>
        <button onClick={() => setEjercicio("7")}>7. Buscador</button>
        <button onClick={() => setEjercicio("8")}>8. Frases</button>
        <button onClick={() => setEjercicio("9")}>9. Gastos</button>
        <button onClick={() => setEjercicio("10")}>10. Temas</button>

        <h2>⚡ useEffect</h2>

        <button onClick={() => setEjercicio("11")}>11. Clima</button>
        <button onClick={() => setEjercicio("12")}>12. Chat</button>
        <button onClick={() => setEjercicio("13")}>13. Pomodoro</button>
        <button onClick={() => setEjercicio("14")}>14. Noticias</button>

        <h2>🧭 React Router</h2>

        <button onClick={() => setEjercicio("15")}>15. Blog</button>
        <button onClick={() => setEjercicio("16")}>16. Tienda</button>
        <button onClick={() => setEjercicio("17")}>17. Dashboard</button>
        <button onClick={() => setEjercicio("18")}>18. Reserva</button>

      </div>

      <div className="contenido">

        {!ejercicio && (
          <h2>Selecciona un ejercicio 👆</h2>
        )}

        {ejercicio === "1" && <Contador />}
        {ejercicio === "2" && <Formulario />}
        {ejercicio === "3" && <ListaTareas />}
        {ejercicio === "4" && <Conversor />}
        {ejercicio === "5" && <Calculadora />}
        {ejercicio === "6" && <TiendaCafe />}
        {ejercicio === "7" && <Buscador />}
        {ejercicio === "8" && <Frases />}
        {ejercicio === "9" && <Gastos />}
        {ejercicio === "10" && <Temas />}
        {ejercicio === "11" && <Clima />}
        {ejercicio === "12" && <Chat />}
        {ejercicio === "13" && <Pomodoro />}
        {ejercicio === "14" && <Noticias />}
        {ejercicio === "15" && <Blog />}
        {ejercicio === "16" && <Tienda />}
        {ejercicio === "17" && <Dashboard />}
        {ejercicio === "18" && <Reserva />}

      </div>

    </div>
  );
}

export default App;