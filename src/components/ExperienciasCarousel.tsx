import { useState, useRef, useEffect } from "react";
import ExperienceCard from "./ExperienceCard";
import type { ExperienciaItem } from "../lib/data";

type ExperienciasCarouselProps = {
  items: ExperienciaItem[];
};

const getVisibleCount = (width: number) => {
  if (width >= 1024) return 3;
  if (width >= 768) return 2;
  return 1;
};

const ExperienciasCarousel = ({ items }: ExperienciasCarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [containerWidth, setContainerWidth] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);
  const containerRef = useRef<HTMLDivElement>(null);
  const maxIndex = Math.max(0, items.length - visibleCount);
  const displayIndex = Math.min(currentIndex, maxIndex);

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        const w = containerRef.current.offsetWidth;
        setContainerWidth(w);
        setVisibleCount(getVisibleCount(w));
      }
    };
    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    if (containerRef.current) ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const id = setInterval(() => {
      setCurrentIndex((i) => (i >= maxIndex ? 0 : i + 1));
    }, 4000);
    return () => clearInterval(id);
  }, [isPaused, maxIndex]);

  const goPrev = () =>
    setCurrentIndex((i) => (i <= 0 ? maxIndex : i - 1));
  const goNext = () =>
    setCurrentIndex((i) => (i >= maxIndex ? 0 : i + 1));

  const cardWidthPx =
    containerWidth > 0 && visibleCount > 0
      ? containerWidth / visibleCount
      : 320;
  const translateX = -displayIndex * cardWidthPx;

  return (
    <div
      ref={containerRef}
      className="relative w-full"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Botón izquierda */}
      <button
        type="button"
        onClick={goPrev}
        className="absolute bottom-0 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-(--color-sand) text-(--color-earth) shadow-md transition hover:bg-(--color-sage) hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--color-sage) focus-visible:ring-offset-2"
        aria-label="Anterior experiencia"
      >
        <svg
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>

      {/* Botón derecha */}
      <button
        type="button"
        onClick={goNext}
        className="absolute right-0 bottom-0 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-(--color-sand) text-(--color-earth) shadow-md transition hover:bg-(--color-sage) hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--color-sage) focus-visible:ring-offset-2"
        aria-label="Siguiente experiencia"
      >
        <svg
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </button>

      {/* Carrusel */}
      <div className="overflow-hidden px-12">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(${translateX}px)` }}
        >
          {items.map((item) => (
            <div
              key={item.id}
              className="flex-none px-2 sm:px-3"
              style={{ width: `${cardWidthPx}px`, minWidth: `${cardWidthPx}px` }}
            >
              <ExperienceCard item={item} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExperienciasCarousel;
