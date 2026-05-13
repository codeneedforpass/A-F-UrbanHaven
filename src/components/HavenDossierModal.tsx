import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  X,
  MapPin,
  Bed,
  BedDouble,
  Bath,
  Square,
  Users,
  Building2,
  ExternalLink,
} from "lucide-react";
import type { Haven } from "../lib/data";
import { CONTACT } from "../lib/data";
import ContactDropdown from "./ContactDropdown";

type Props = {
  haven: Haven;
  onClose: () => void;
};

export default function HavenDossierModal({ haven, onClose }: Props) {
  const [activeIdx, setActiveIdx] = useState(0);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const titleId = useId();

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    const t = window.setTimeout(() => closeBtnRef.current?.focus(), 60);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(t);
    };
  }, [onClose]);

  const active = haven.gallery[activeIdx] ?? haven.gallery[0];

  const specItems = [
    { icon: Bed, label: "Bedrooms", value: haven.specs.bedrooms.toString() },
    { icon: BedDouble, label: "Beds", value: haven.specs.beds.toString() },
    { icon: Bath, label: "Bathrooms", value: haven.specs.bathrooms.toString() },
    { icon: Users, label: "Sleeps", value: haven.specs.sleeps.toString() },
    { icon: Square, label: "Floor Area", value: haven.specs.area },
    { icon: Building2, label: "Parking", value: haven.specs.parking },
  ];

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-end md:items-center justify-center md:p-6"
      aria-hidden={false}
    >
      <div
        className="dossier-backdrop absolute inset-0 bg-luxury-black/85 backdrop-blur-md"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="dossier-panel relative bg-luxury-cream w-full max-w-6xl max-h-[94vh] max-h-[94dvh] overflow-y-auto overscroll-contain shadow-2xl"
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close dossier"
          className="absolute top-4 right-4 z-10 w-11 h-11 rounded-full bg-luxury-cream/95 text-luxury-black hover:bg-luxury-gold hover:text-luxury-black backdrop-blur-sm flex items-center justify-center transition-colors shadow-sm"
        >
          <X size={20} />
        </button>

        {active && (
          <div className="relative aspect-[16/10] md:aspect-[16/9] bg-luxury-black overflow-hidden">
            <img
              src={active.src}
              alt={`${haven.title} \u2014 ${active.label}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 p-5 md:p-7 flex items-end justify-between bg-gradient-to-t from-luxury-black/70 to-transparent text-luxury-cream">
              <span className="text-[10px] uppercase tracking-[0.3em]">
                {active.label}
              </span>
              <span className="text-[10px] uppercase tracking-[0.3em] text-luxury-cream/70">
                {String(activeIdx + 1).padStart(2, "0")} /{" "}
                {String(haven.gallery.length).padStart(2, "0")}
              </span>
            </div>
          </div>
        )}

        <div className="px-4 sm:px-5 md:px-8 py-3 sm:py-4 border-b border-luxury-black/10 flex gap-2.5 sm:gap-3 overflow-x-auto no-scrollbar">
          {haven.gallery.map((g, i) => (
            <button
              key={g.src}
              type="button"
              onClick={() => setActiveIdx(i)}
              aria-label={`Show ${g.label}`}
              aria-pressed={i === activeIdx}
              className={`relative shrink-0 w-20 h-14 sm:w-24 sm:h-16 md:w-28 md:h-20 overflow-hidden bg-luxury-black transition-opacity duration-300 ${
                i === activeIdx
                  ? "opacity-100 ring-2 ring-luxury-gold ring-offset-2 ring-offset-luxury-cream"
                  : "opacity-55 hover:opacity-90"
              }`}
            >
              <img
                src={g.src}
                alt=""
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </button>
          ))}
        </div>

        <div className="px-5 sm:px-6 md:px-10 py-8 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <span className="text-[10px] uppercase tracking-[0.3em] text-luxury-gold font-bold">
                Dossier &middot; No.{" "}
                {haven.id.toString().padStart(2, "0")}
              </span>
              <h2
                id={titleId}
                className="text-4xl md:text-5xl text-luxury-black leading-[1.05]"
              >
                {haven.title}
              </h2>
              <p className="text-[11px] uppercase tracking-widest text-luxury-black/50 inline-flex items-center">
                <MapPin size={12} className="mr-2 text-luxury-gold" />
                {haven.location}
              </p>
            </div>

            <div className="space-y-5 text-luxury-black/75 leading-relaxed">
              {haven.longDescription.split("\n\n").map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="border-t border-luxury-black/10 pt-8">
              <h4 className="text-[10px] uppercase tracking-[0.3em] text-luxury-black font-bold mb-5">
                What&rsquo;s Included
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                {haven.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start text-sm text-luxury-black/80"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 mr-3 w-1.5 h-1.5 bg-luxury-gold shrink-0 rounded-full"
                    />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-5 space-y-7">
            <div className="bg-luxury-black text-luxury-cream p-7 md:p-8">
              <span className="block text-[10px] uppercase tracking-[0.3em] text-luxury-gold font-bold mb-3">
                Reserve
              </span>
              <div className="text-3xl md:text-4xl font-serif italic leading-tight">
                Available on Airbnb
              </div>
              <p className="text-[11px] uppercase tracking-widest text-luxury-cream/55 mt-5">
                Live rates &amp; calendar at airbnb.com/h/aandfurbanhaven
              </p>
            </div>

            <div className="border-t border-b border-luxury-black/10 py-6 grid grid-cols-2 gap-y-7 gap-x-4">
              {specItems.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-3">
                  <span className="w-9 h-9 rounded-full bg-luxury-gold/15 text-luxury-gold flex items-center justify-center shrink-0">
                    <Icon size={16} strokeWidth={1.75} />
                  </span>
                  <div className="space-y-0.5">
                    <span className="block text-[10px] uppercase tracking-[0.25em] text-luxury-black/45">
                      {label}
                    </span>
                    <span className="block text-sm text-luxury-black">
                      {value}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <a
                href={CONTACT.airbnbUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex items-center justify-between w-full px-6 py-4 bg-luxury-black text-luxury-cream text-[11px] uppercase tracking-[0.25em] font-bold hover:bg-luxury-gold hover:text-luxury-black transition-colors duration-300"
              >
                <span>Book on Airbnb</span>
                <ExternalLink size={14} />
              </a>
              <ContactDropdown variant="outline" />
            </div>
          </aside>
        </div>
      </div>
    </div>,
    document.body
  );
}
