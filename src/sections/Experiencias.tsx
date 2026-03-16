import ExperienciasCarousel from "../components/ExperienciasCarousel";
import { experienciasSection, experienciasItems } from "../lib/data";

const Experiencias = () => {
  return (
    <section
      id="experiencias"
      className="scroll-m-20 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      aria-labelledby="experiencias-heading"
      data-aos="fade-up"
      data-aos-duration="700"
    >
      <header className="mb-10 text-center lg:mb-14">
        <h2
          id="experiencias-heading"
          className="font-serif text-3xl font-medium text-(--color-earth) sm:text-4xl"
        >
          {experienciasSection.title}
        </h2>
        <div
          className="mx-auto mt-2 h-0.5 w-12 bg-(--color-sage)"
          aria-hidden="true"
        />
      </header>

      <ExperienciasCarousel items={experienciasItems} />
    </section>
  );
};

export default Experiencias;
