import AtmosphereItem from "../components/AtmosphereItem";
import { atmosferaSection, atmosferaItems } from "../lib/data";

const Atmosfera = () => {
  return (
    <section
      id="atmosfera"
      className="scroll-m-20 flex items-center justify-center bg-(--color-sand)"
      aria-labelledby="atmosfera-heading"
      data-aos="fade-up"
      data-aos-duration="700"
    >
      <article className="max-w-6xl mx-auto px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <header className="mb-10 lg:mb-14">
          <h2
            id="atmosfera-heading"
            className="font-serif text-3xl font-medium text-(--color-earth) sm:text-4xl"
          >
            {atmosferaSection.title}
          </h2>
          <div
            className="mt-2 h-0.5 w-12 bg-(--color-sage)"
            aria-hidden="true"
          />
        </header>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {atmosferaItems.map((item, index) => (
            <div key={item.id} data-aos="fade-up" data-aos-delay={80 + index * 80} data-aos-duration="600">
              <AtmosphereItem item={item} />
            </div>
          ))}
        </div>
      </article>
    </section>
  );
};

export default Atmosfera;
