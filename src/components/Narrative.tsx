import { Star, BadgeCheck } from "lucide-react";
import { RATING } from "../lib/data";
import ContactDropdown from "./ContactDropdown";

export default function Narrative() {
  return (
    <section
      id="about"
      className="py-24 md:py-40 bg-luxury-black text-luxury-cream overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-center">
        <div className="relative aspect-[4/5] sm:aspect-square md:aspect-[3/4] order-1 md:order-1">
          <img
            src="/hosts.png"
            alt="Albert and Fatima — your hosts at A&F Urban Haven"
            className="w-full h-full object-cover object-center"
          />
          <span className="absolute top-4 left-4 text-[10px] uppercase tracking-[0.3em] text-luxury-cream/90 bg-luxury-black/55 backdrop-blur-sm px-3 py-1">
            Your Hosts
          </span>
        </div>

        <div className="space-y-7 md:space-y-8 order-2 md:order-2">
          <span className="text-xs uppercase tracking-[0.3em] text-luxury-gold font-bold">
            Your Hosts
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-7xl leading-[0.95] italic font-light">
            Hosted by <br />
            <span className="font-bold not-italic">Fatima &amp; Albert.</span>
          </h2>

          {/* Rating plaque — anchored to the title */}
          <div className="inline-flex items-stretch bg-luxury-gold text-luxury-black max-w-full">
            <div className="flex items-center gap-2 sm:gap-2.5 px-4 sm:px-5 py-3.5 border-r border-luxury-black/15">
              <Star
                size={20}
                strokeWidth={0}
                fill="currentColor"
                className="text-luxury-black"
              />
              <span className="text-2xl sm:text-3xl font-serif italic leading-none">
                {RATING.overall.toFixed(1)}
              </span>
            </div>
            <div className="flex flex-col justify-center px-4 sm:px-5 py-3.5 min-w-0">
              <span className="text-[10px] uppercase tracking-[0.25em] sm:tracking-[0.3em] font-bold leading-tight inline-flex items-center gap-1.5 whitespace-nowrap">
                <BadgeCheck size={11} strokeWidth={2.5} />
                Superhost
              </span>
              <span className="text-[10px] uppercase tracking-[0.25em] sm:tracking-[0.3em] leading-tight mt-1 text-luxury-black/70 whitespace-nowrap">
                {RATING.count} reviews &middot; 11 mo. hosting
              </span>
            </div>
          </div>

          <p className="text-luxury-cream/65 leading-loose max-w-xl">
            We built A&amp;F Urban Haven to be the kind of place we&rsquo;d
            want to stay in ourselves &mdash; clean, calm, fully equipped, and
            personally cared for. Fatima is a Superhost on Airbnb with
            consistent 5.0 ratings; Albert and our guest assistants Fred and
            Alita are on call to help with check-in, parking, and anything you
            need during your stay.
          </p>

          <div className="pt-6">
            <ContactDropdown variant="circle" />
          </div>
        </div>
      </div>
    </section>
  );
}
