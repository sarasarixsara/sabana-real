"use client";
import TestimoniosCard from "./TestimoniosCard";
import useEmblaCarousel from "embla-carousel-react";
import "../../app/embla.css";
const EmblaCarousel = ({ fotos, options }) => {
  const [emblaRef] = useEmblaCarousel(options);

  return (
    <section className="my-8 pl-4 md:pl-12">
      <div>
        <p className="text-colorDark text-[20px] my-6 md:text-[26px] font-semibold ">
          Fotos
        </p>
        <div className="embla-testimonio py-4 ">
          <div className="embla__viewport-testimonio " ref={emblaRef}>
            <div className="embla__container-testimonio ">
              {fotos.map((foto, idx) => (
                <div
                  className="embla__slide-testimonio"
                  key={foto.id || idx}
                >
                  <img src={foto} alt="foto" className="w-full h-full rounded-xl" />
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
