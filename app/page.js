import Image from "next/image";

export default async function Proyectos() {

  let proyectos = [];
  let error = false;

  try {
    const res = await fetch("http://127.0.0.1/Wordpress/wp-json/wp/v2/posts", {
      cache: "no-store"
    });

    if (!res.ok) throw new Error("Error API");

    proyectos = await res.json();
  } catch (e) {
    error = true;
  }

  if (error) {
    return <p>No se pudieron cargar los proyectos</p>;
  }

  if (proyectos.length === 0) {
    return <p>No hay proyectos disponibles</p>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1 className="text-3xl font-bold">Proyectos</h1>
      <p>Aquí puedes ver mis proyectos</p>

      <ul>
        {proyectos.map((proyecto) => (
          <li key={proyecto.id} style={{ marginBottom: "20px" }}>

            <h2
              dangerouslySetInnerHTML={{
                __html: proyecto.title.rendered
              }}
            />

          <p
  dangerouslySetInnerHTML={{
       __html: proyecto.excerpt.rendered || proyecto.content.rendered
  }}
/>

            <a href={`/proyectos/${proyecto.slug}`}>
              Ver más 
            </a>

          </li>
        ))}
      </ul>
    </div>
  );
}