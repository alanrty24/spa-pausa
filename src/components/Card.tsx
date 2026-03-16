import Button from "./Button";

type CardProps = {
  image: string;
  imageAlt: string;
  title: string;
  description: string;
  ctaText?: string;
  ctaHref?: string;
  className?: string;
};

const Card = ({
  image,
  imageAlt,
  title,
  description,
  ctaText,
  ctaHref,
  className = "",
}: CardProps) => {
  return (
    <article
      className={`overflow-hidden rounded-xl bg-white shadow-[0_4px_10px_rgba(0,0,0,0.05)] ${className}`}
    >
      <div className="aspect-4/3 w-full overflow-hidden rounded-t-xl">
        <img
          src={image}
          alt={imageAlt}
          className="h-full w-full object-cover transition-all duration-300 ease-in-out hover:scale-110 hover:cursor-pointer"
          loading="lazy"
        />
      </div>
      <div className="flex flex-col gap-3 p-6">
        <h3 className="text-lg font-semibold text-(--color-earth)">
          {title}
        </h3>
        <p className="text-sm leading-relaxed text-(--color-earth)/70">
          {description}
        </p>
        {ctaText && ctaHref && (
          <div className="mt-2">
            <Button as="a" href={ctaHref} variant="link">
              {ctaText}
            </Button>
          </div>
        )}
      </div>
    </article>
  );
};

export default Card;
