import { useState } from "react";
import {
  MapPin,
  ArrowRight,
  Maximize2,
  ExternalLink,
  Star,
  BadgeCheck,
} from "lucide-react";
import { HAVENS, CONTACT, RATING } from "../lib/data";
import HavenDossierModal from "./HavenDossierModal";

export default function Collection() {
  const haven = HAVENS[0];
  const [open, setOpen] = useState(false);
  if (!haven) return null;

  const openModal = () => setOpen(true);

  return (
    <section
      id="collection"
      className="py-24 md:py-32 bg-luxury-cream overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-8 mb-12 md:mb-20">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-luxury-gold font-bold mb-4 block">
              01 / The Stay
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl text-luxury-black max-w-xl leading-[1.05]">
              A Calm Stay{" "}
              <span className="italic font-light">for Up to Six.</span>
            </h2>
          </div>
          <p className="text-sm text-luxury-black/55 max-w-sm md:text-right">
            Our two-bedroom condo in Pasig &mdash; designed to feel like a
            quiet home rather than a hotel room.
          </p>
        </div>

        <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <button
            type="button"
            onClick={openModal}
            aria-label={`Open dossier for ${haven.title}`}
            className="lg:col-span-7 block text-left group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-luxury-gold"
          >
            <div className="relative overflow-hidden bg-luxury-black aspect-[4/5] lg:aspect-auto lg:h-full lg:min-h-[560px]">
              <img
                src={haven.image}
                alt={haven.title}
                loading="lazy"
                className="w-full h-full object-cover opacity-90 transition-all duration-700 group-hover:scale-[1.03] group-hover:opacity-100"
              />
              <span className="absolute top-4 left-4 text-[10px] uppercase tracking-[0.3em] text-luxury-cream/85 bg-luxury-black/40 backdrop-blur-sm px-3 py-1">
                No. {haven.id.toString().padStart(2, "0")}
              </span>
              <span className="absolute top-4 right-4 text-[10px] uppercase tracking-[0.3em] text-luxury-black bg-luxury-gold px-3 py-1 inline-flex items-center gap-1.5">
                <BadgeCheck size={11} strokeWidth={2.25} />
                Superhost
              </span>

              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-luxury-black/30">
                <span className="inline-flex items-center gap-3 px-6 py-3 bg-luxury-cream text-luxury-black text-[10px] uppercase tracking-[0.3em] font-bold shadow-md">
                  <Maximize2 size={12} />
                  View Dossier
                </span>
              </div>
            </div>
          </button>

          <div className="lg:col-span-5 flex flex-col justify-between lg:py-2 gap-8 lg:gap-10">
            <div className="space-y-5">
              <span className="text-[10px] uppercase tracking-[0.3em] text-luxury-gold font-bold">
                Featured Listing
              </span>
              <h3 className="text-3xl sm:text-4xl md:text-5xl text-luxury-black leading-[1.05]">
                {haven.title}
              </h3>
              <p className="text-[11px] uppercase tracking-widest text-luxury-black/45 flex items-center">
                <MapPin size={12} className="mr-2 text-luxury-gold shrink-0" />
                {haven.location}
              </p>

              {/* Rating row — wraps cleanly on narrow screens */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 pt-1">
                <div className="flex items-center gap-1.5">
                  <Star
                    size={18}
                    strokeWidth={0}
                    fill="currentColor"
                    className="text-luxury-gold"
                  />
                  <span className="text-2xl font-serif italic text-luxury-black leading-none">
                    {RATING.overall.toFixed(1)}
                  </span>
                </div>
                <span className="h-3 w-px bg-luxury-black/15" />
                <a
                  href="#reviews"
                  className="text-[11px] uppercase tracking-widest text-luxury-black/55 hover:text-luxury-black transition-colors"
                >
                  {RATING.count} reviews
                </a>
                <span className="h-3 w-px bg-luxury-black/15" />
                <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-widest text-luxury-black/55">
                  <BadgeCheck size={12} className="text-luxury-gold" />
                  Superhost
                </span>
              </div>

              <p className="text-luxury-black/65 leading-relaxed pt-2 max-w-md">
                {haven.description}
              </p>
            </div>

            <div className="space-y-6">
              <div className="border-t border-luxury-black/10 pt-6 flex items-baseline justify-between gap-4">
                <span className="text-[10px] uppercase tracking-[0.3em] text-luxury-black/45">
                  Reserve
                </span>
                <span className="text-sm font-serif italic text-luxury-black text-right">
                  {haven.specs.bedrooms} BR &middot; {haven.specs.beds} Beds
                  &middot; Sleeps {haven.specs.sleeps}
                </span>
              </div>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={openModal}
                  className="group/btn inline-flex items-center justify-between w-full px-6 py-4 bg-luxury-black text-luxury-cream text-[11px] uppercase tracking-[0.25em] font-bold hover:bg-luxury-gold hover:text-luxury-black transition-colors duration-300"
                >
                  <span>View Dossier</span>
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover/btn:translate-x-1"
                  />
                </button>

                <a
                  href={CONTACT.airbnbUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn inline-flex items-center justify-between w-full px-6 py-4 border border-luxury-black text-luxury-black text-[11px] uppercase tracking-[0.25em] font-bold hover:bg-luxury-black hover:text-luxury-cream transition-colors duration-300"
                >
                  <span>Book on Airbnb</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>
        </article>
      </div>

      {open && (
        <HavenDossierModal haven={haven} onClose={() => setOpen(false)} />
      )}
    </section>
  );
}
