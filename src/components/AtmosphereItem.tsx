import type { AtmosferaItem } from "../lib/data";

type AtmosphereItemProps = {
  item: AtmosferaItem;
};

const AtmosphereItem = ({ item }: AtmosphereItemProps) => {
  if (item.type === "image") {
    return (
      <div className="group relative h-full min-h-[200px] overflow-hidden rounded-xl cursor-pointer">
        <img
          src={item.imageUrl}
          alt={item.alt}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-110"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-[200px] flex-col justify-center rounded-xl bg-[#2d4a3e] px-6 py-8 text-center">
      <p className="text-sm font-medium tracking-widest text-white/90">
        {item.title}
      </p>
      <p className="mt-3 text-xs leading-relaxed text-white/80">
        {item.lines.join(" ")}
      </p>
    </div>
  );
};

export default AtmosphereItem;
