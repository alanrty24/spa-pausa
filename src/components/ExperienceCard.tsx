import type { ExperienciaItem } from "../lib/data";

const STARS = 5;

type ExperienceCardProps = {
  item: ExperienciaItem;
};

const ExperienceCard = ({ item }: ExperienceCardProps) => {
  return (
    <div className="group flex h-full min-h-[200px] cursor-pointer flex-none flex-col justify-between rounded-xl bg-(--color-offwhite) px-6 py-6 shadow-[0_2px_12px_rgba(92,84,65,0.06)] transition-transform duration-300 ease-out hover:scale-110 hover:shadow-[0_8px_24px_rgba(92,84,65,0.1)]">
      <div className="flex gap-0.5">
        {Array.from({ length: STARS }, (_, i) => (
          <span
            key={i}
            className="text-(--color-sage)"
            aria-hidden="true"
          >
            ★
          </span>
        ))}
      </div>
      <p className="mt-4 flex-1 font-serif text-base italic leading-relaxed text-(--color-earth)/90">
        "{item.quote}"
      </p>
      <p className="mt-4 text-xs font-medium tracking-widest text-(--color-earth)/80">
        {item.name.toUpperCase()}
      </p>
    </div>
  );
};

export default ExperienceCard;
