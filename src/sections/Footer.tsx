import { footerData } from "../lib/data";

const Footer = () => {
  return (
    <footer
      className="bg-(--color-earth) text-(--color-sand)/95"
      role="contentinfo"
      data-aos="fade-up"
      data-aos-duration="700"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Pausa Spa + descripción + redes */}
          <div className="lg:col-span-1">
            <p className="font-serif text-2xl text-(--color-sand)">
              {footerData.brand}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-(--color-sand)/80">
              {footerData.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-6">
              {footerData.social.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-(--color-sand)/90 underline-offset-2 hover:text-(--color-sage) hover:underline"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Visitanos */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-(--color-sand)">
              {footerData.visitanos.title}
            </h3>
            <address className="mt-4 not-italic">
              <p className="text-sm leading-relaxed text-(--color-sand)/80">
                {footerData.visitanos.address[0]}
                <br />
                {footerData.visitanos.address[1]}
              </p>
              <p className="mt-2 text-sm text-(--color-sand)/80">
                <a
                  href={`tel:${footerData.visitanos.phone.replace(/\s/g, "")}`}
                  className="hover:text-(--color-sage)"
                >
                  {footerData.visitanos.phone}
                </a>
              </p>
              <p className="mt-1 text-sm text-(--color-sand)/80">
                <a
                  href={`mailto:${footerData.visitanos.email}`}
                  className="hover:text-(--color-sage)"
                >
                  {footerData.visitanos.email}
                </a>
              </p>
            </address>
          </div>

          {/* Horario */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-(--color-sand)">
              {footerData.horario.title}
            </h3>
            <ul className="mt-4 space-y-1 text-sm text-(--color-sand)/80">
              {footerData.horario.lines.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="mt-12 border-t border-(--color-sand)/20 pt-8 lg:mt-16"
          aria-hidden="true"
        />
        <div className="flex flex-col items-center justify-between gap-4 pt-6 text-sm text-(--color-sand)/80 sm:flex-row">
          <p>{footerData.copyright}</p>
          <nav className="flex gap-6" aria-label="Enlaces legales">
            {footerData.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-(--color-sage) hover:underline"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
