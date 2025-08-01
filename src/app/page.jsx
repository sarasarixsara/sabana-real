import Navbar from "./components/Navbar";
import ImageContainer from "./components/ImageContainer";
import Proyectos from "./components/Proyectos";
import Testimonios from "./components/Testimonios";
import Nosotros from "./components/Nosotros";
import proyectos from "./data/proyectos"; // Importa todos los datos desde proyectos.js

export default async function LandingPage({}) {
  // Junta todos los testimonios de cada proyecto en un solo array
  const testimonios = proyectos.flatMap((p) => p.testimonios ?? []);

  return (
    <div className="font-sans scrollbar-hidden">
      <Navbar />
      <ImageContainer children={"/fondo.png"} size={"small"} />
      <section id="proyectos">
        <Proyectos projects={proyectos} options={{ loop: false }} />
      </section>
      <section id="testimonios">
        <Testimonios
          testimonios={testimonios}
          title="Testimonios"
          options={{ loop: false }}
        />
      </section>
      <section id="nosotros">
        <Nosotros />
      </section>
    </div>
  );
}
