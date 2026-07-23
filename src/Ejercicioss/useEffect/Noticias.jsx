import { useEffect, useState } from "react";

function Noticias() {
  const [noticias, setNoticias] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const temporizador = setTimeout(() => {
      setNoticias([
        {
          id: 1,
          titulo: "Nueva versión de React disponible",
          descripcion: "React presenta nuevas mejoras para desarrolladores.",
        },
        {
          id: 2,
          titulo: "Vite mejora la velocidad de desarrollo",
          descripcion: "La herramienta permite crear proyectos más rápidamente.",
        },
        {
          id: 3,
          titulo: "JavaScript sigue creciendo",
          descripcion: "Continúa siendo uno de los lenguajes más utilizados.",
        },
      ]);

      setCargando(false);
    }, 1000);

    return () => clearTimeout(temporizador);
  }, []);

  return (
    <div>
      <h2>Feed de Noticias</h2>

      {cargando ? (
        <p>Cargando noticias...</p>
      ) : (
        noticias.map((noticia) => (
          <article key={noticia.id}>
            <h3>{noticia.titulo}</h3>
            <p>{noticia.descripcion}</p>
            <hr />
          </article>
        ))
      )}
    </div>
  );
}

export default Noticias;