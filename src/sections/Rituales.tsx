import Card from "../components/Card";
import { ritualesSection, ritualesCards } from "../lib/data";

const Rituales = () => {
  return (
    <section
      id="rituales"
      className="scroll-m-20 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      aria-labelledby="rituales-heading"
      data-aos="fade-up"
      data-aos-duration="700"
    >
      <header className="mx-auto max-w-2xl text-center">
        <h2
          id="rituales-heading"
          className="font-serif text-5xl font-medium text-(--color-earth) sm:text-4xl"
        >
          {ritualesSection.title}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-(--color-earth)/70">
          {ritualesSection.subtitle}
        </p>
      </header>

      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
        {ritualesCards.map((card, index) => (
          <div key={card.id} data-aos="fade-up" data-aos-delay={100 + index * 100} data-aos-duration="600">
          <Card
            key={card.id}
            image={card.image}
            imageAlt={card.imageAlt}
            title={card.title}
            description={card.description}
            ctaText={card.ctaText}
            ctaHref={card.ctaHref}
          />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Rituales;
