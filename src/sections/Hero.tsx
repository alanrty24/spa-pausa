const Hero = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-screen  lg:min-h-screen pt-24 flex items-center justify-center"
      aria-labelledby="hero-heading"
    >
      <img
        src="/images/hero.png"
        alt="Spa de lujo con ambiente relajante"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />

      <div className="absolute inset-0 -z-10 bg-black/40" />

      <div
        className="relative mx-auto flex w-full flex-col items-center gap-6 px-6 text-center"
        data-aos="fade-up"
        data-aos-duration="800"
        data-aos-delay="100"
      >
        <p className="text-sm md:text-lg lg:text-xl tracking-[0.3em] uppercase text-(--color-sage)/80">
          Encuentra tu serenidad
        </p>

        <h1
          id="hero-heading"
          className="text-5xl md:text-8xl font-serif leading-snug w-full sm:text-3xl font-light text-(--color-offwhite)"
        >
          Un momento de pura pausa.
        </h1>

        <a
          href="#reserva"
          className="mt-2 inline-flex items-center justify-center rounded-xl bg-(--color-sage) px-6 py-3 text-lg font-medium text-(--color-offwhite) shadow-md transition hover:bg-(--color-sage)/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--color-sage) focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
        >
          Reserva tu santuario
        </a>
      </div>
    </section>
  );
};

export default Hero;