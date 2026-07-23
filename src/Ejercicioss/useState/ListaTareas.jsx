import { useState } from "react";

function ListaTareas() {
  const [tarea, setTarea] = useState("");
  const [lista, setLista] = useState([]);

  const agregar = () => {
    if (tarea.trim() === "") return;

    setLista([...lista, tarea]);
    setTarea("");
  };

  return (
    <div>
      <h2>Lista de Tareas</h2>

      <input
        value={tarea}
        onChange={(e) => setTarea(e.target.value)}
        placeholder="Nueva tarea"
      />

      <button onClick={agregar}>Agregar</button>

      <ul>
        {lista.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default ListaTareas;