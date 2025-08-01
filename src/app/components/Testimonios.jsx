"use client";
import TestimoniosCard from "./TestimoniosCard";
import useEmblaCarousel from "embla-carousel-react";
import "../../app/embla.css";
const EmblaCarousel = ({ title, testimonios, options }) => {
  const [emblaRef] = useEmblaCarousel(options);

  return (
    <section className="my-8 pl-4 md:pl-12">
      <div>
        <p className="text-colorDark md:font-medium my-6 text-[24px] font-semibold md:text-[40px] font-primary">
          {title}
        </p>
        <div className="embla-testimonio py-4 ">
          <div className="embla__viewport-testimonio " ref={emblaRef}>
            <div className="embla__container-testimonio ">
              {testimonios.map((testimonio, idx) => (
                <div className="embla__slide-testimonio" key={testimonio.id || idx}>
                  <TestimoniosCard {...testimonio} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default EmblaCarousel;