import { MapPin, ArrowRight, Pin } from "lucide-react";
import { LOCATION } from "../lib/data";

export default function Location() {
  // Bounding box ~ a few city blocks around the pin
  const PAD_LAT = 0.005;
  const PAD_LNG = 0.008;
  const bbox = [
    LOCATION.lng - PAD_LNG,
    LOCATION.lat - PAD_LAT,
    LOCATION.lng + PAD_LNG,
    LOCATION.lat + PAD_LAT,
  ].join("%2C");

  const osmUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${LOCATION.lat}%2C${LOCATION.lng}`;
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${LOCATION.lat},${LOCATION.lng}`;

  return (
    <section id="location" className="bg-luxury-cream">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch border-y border-luxury-black/10 py-20 md:py-28 gap-12 md:gap-16 lg:gap-20">
          {/* Map block */}
          <div className="md:col-span-7 lg:col-span-7 relative overflow-hidden bg-luxury-black/5 border border-luxury-black/10 aspect-[4/5] md:aspect-auto md:min-h-[560px]">
            <iframe
              title={`Map of ${LOCATION.name}, ${LOCATION.city}`}
              src={osmUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full"
              style={{
                border: 0,
                filter: "grayscale(0.18) contrast(1.05) saturate(0.9)",
              }}
            />

            {/* Subtle vignette to soften the map edges */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 shadow-[inset_0_0_60px_rgba(26,26,26,0.12)]"
            />

            {/* Top label */}
            <div className="absolute top-4 left-4 z-10 bg-luxury-cream/95 backdrop-blur-sm border border-luxury-black/5 px-4 py-2 inline-flex items-center gap-2 shadow-sm">
              <MapPin size={12} className="text-luxury-gold" />
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-luxury-black">
                Neighborhood Map
              </span>
            </div>

            {/* Pinpoint info card */}
            <div className="absolute left-4 right-4 bottom-4 md:right-auto md:max-w-xs z-10 bg-luxury-cream/95 backdrop-blur-sm border border-luxury-black/5 p-5 shadow-sm">
              <div className="flex items-start justify-between mb-3">
                <span className="text-[10px] uppercase tracking-[0.3em] text-luxury-gold font-bold">
                  Pinpoint
                </span>
                <Pin size={14} className="text-luxury-gold shrink-0" />
              </div>
              <p className="text-sm text-luxury-black leading-snug mb-2">
                {LOCATION.address}
              </p>
              <p className="text-[11px] text-luxury-black/55 font-serif italic">
                {LOCATION.coordinates}
              </p>
            </div>
          </div>

          {/* Location detail */}
          <div className="md:col-span-5 lg:col-span-5 self-center space-y-10">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.3em] text-luxury-gold font-bold block">
                05 / The Location
              </span>
              <h3 className="text-4xl md:text-5xl text-luxury-black leading-[1.05]">
                {LOCATION.name},{" "}
                <span className="italic font-light">{LOCATION.city}.</span>
              </h3>
              <p className="text-luxury-black/60 leading-relaxed max-w-md">
                {LOCATION.intro}
              </p>
            </div>

            {/* Address + coordinates */}
            <div className="border-t border-luxury-black/10 pt-6 grid grid-cols-2 gap-6">
              <div>
                <span className="block text-[10px] uppercase tracking-[0.3em] text-luxury-black/45 mb-2">
                  Address
                </span>
                <p className="text-sm text-luxury-black/80 flex items-start">
                  <MapPin
                    size={12}
                    className="mr-2 mt-1 text-luxury-gold shrink-0"
                  />
                  {LOCATION.address}
                </p>
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-[0.3em] text-luxury-black/45 mb-2">
                  Coordinates
                </span>
                <p className="text-sm text-luxury-black/80 font-serif italic">
                  {LOCATION.coordinates}
                </p>
              </div>
            </div>

            {/* Highlights */}
            <div className="border-t border-luxury-black/10 pt-6">
              <span className="block text-[10px] uppercase tracking-[0.3em] text-luxury-black/45 mb-5">
                What&rsquo;s Nearby
              </span>
              <ul className="divide-y divide-luxury-black/5">
                {LOCATION.highlights.map((h) => (
                  <li
                    key={h.label}
                    className="flex items-center justify-between py-3"
                  >
                    <span className="text-sm text-luxury-black/85">
                      {h.label}
                    </span>
                    <span className="text-[11px] uppercase tracking-widest text-luxury-black/50">
                      {h.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-4 text-[11px] uppercase tracking-[0.25em] font-bold text-luxury-black hover:text-luxury-gold transition-colors"
            >
              <span>Open in Maps</span>
              <ArrowRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
