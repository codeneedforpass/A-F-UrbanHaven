import { MapPin } from "lucide-react";
import { NEIGHBORHOOD } from "../lib/data";

export default function Community() {
  const [feature, small1, small2, wide] = NEIGHBORHOOD.views;

  return (
    <section className="py-24 md:py-32 bg-luxury-cream">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14 md:mb-20">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-luxury-gold font-bold mb-4 block">
              04 / Community
            </span>
            <h3 className="text-4xl md:text-5xl text-luxury-black leading-tight max-w-xl">
              Inside{" "}
              <span className="italic font-light">
                Urban Deca Homes Ortigas.
              </span>
            </h3>
          </div>

          <div className="max-w-sm md:text-right space-y-3">
            <p className="text-sm text-luxury-black/55">
              {NEIGHBORHOOD.intro}
            </p>
            <p className="text-[11px] uppercase tracking-widest text-luxury-black/50 inline-flex items-center md:justify-end">
              <MapPin size={12} className="mr-2 text-luxury-gold" />
              {NEIGHBORHOOD.name}, {NEIGHBORHOOD.city}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 auto-rows-[240px] md:auto-rows-[260px] lg:auto-rows-[300px]">
          {feature && (
            <Tile
              view={feature}
              className="md:col-span-2 md:row-span-2 aspect-[4/5] md:aspect-auto"
              size="lg"
            />
          )}
          {small1 && <Tile view={small1} className="md:col-span-1 md:row-span-1" />}
          {small2 && <Tile view={small2} className="md:col-span-1 md:row-span-1" />}
          {wide && (
            <Tile view={wide} className="md:col-span-2 md:row-span-1" />
          )}
        </div>
      </div>
    </section>
  );
}

function Tile({
  view,
  className = "",
  size = "sm",
}: {
  view: { label: string; caption: string; image: string };
  className?: string;
  size?: "sm" | "lg";
}) {
  return (
    <figure
      className={`relative overflow-hidden bg-luxury-black group ${className}`}
    >
      <img
        src={view.image}
        alt={view.caption}
        loading="lazy"
        className="w-full h-full object-cover opacity-90 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/75 via-luxury-black/0 to-transparent" />

      <figcaption
        className={`absolute inset-x-0 bottom-0 p-4 md:p-5 text-luxury-cream ${
          size === "lg" ? "md:p-7" : ""
        }`}
      >
        <span className="block text-[10px] uppercase tracking-[0.3em] text-luxury-gold mb-1.5">
          {view.label}
        </span>
        <p
          className={`leading-snug ${
            size === "lg"
              ? "text-base md:text-lg max-w-xs"
              : "text-xs md:text-sm max-w-[18ch]"
          } text-luxury-cream/90`}
        >
          {view.caption}
        </p>
      </figcaption>
    </figure>
  );
}
