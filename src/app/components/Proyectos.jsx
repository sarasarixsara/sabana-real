"use client";
import React from "react";
import ProyectosCard from "./ProyectosCard";
import useEmblaCarousel from "embla-carousel-react";
import "../../app/embla.css";
const EmblaCarousel = ({ projects, options }) => {
  const [emblaRef] = useEmblaCarousel(options);

  return (
    <section className="my-8 pl-4 md:pl-12">
      <div>
        <p className="text-colorDark font-medium my-6 text-center text-[16px] md:text-[20px] font-primary">
          Recorre virtualmente nuestro proyecto Sabana Real y enamórate de tu
          próximo lote
        </p>
      </div>
      <div className="">
        <p className="  text-colorDark text-[24px] font-semibold md:text-[40px] md:font-medium">Proyectos</p>

        <div className="embla py-4">
          <div className="embla__viewport" ref={emblaRef}>
            <div className="embla__container">
              {projects.map((project, idx) => (
                <div className="embla__slide" key={project.id || idx}>
                  <ProyectosCard {...project} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EmblaCarousel;
