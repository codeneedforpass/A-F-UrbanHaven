import { Star, BadgeCheck, Quote } from "lucide-react";
import { REVIEWS, RATING, CONTACT } from "../lib/data";

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .map((p) => p.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function Reviews() {
  return (
    <section
      id="reviews"
      className="py-24 md:py-32 bg-white border-t border-luxury-black/5"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 md:gap-10 mb-12 md:mb-20">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-luxury-gold font-bold mb-4 block">
              03 / Reviews
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl text-luxury-black max-w-xl leading-[1.05]">
              Words from{" "}
              <span className="italic font-light">our guests.</span>
            </h2>
            <p className="text-sm text-luxury-black/55 max-w-md mt-5">
              Verified reviews from the {RATING.count}+ guests who&rsquo;ve
              stayed with us, pulled from our Airbnb listing.
            </p>
          </div>

          {/* Rating summary card */}
          <div className="bg-luxury-cream border border-luxury-black/[0.06] p-6 md:p-8 md:min-w-[280px]">
            <div className="flex items-baseline gap-3 flex-wrap">
              <Star
                size={26}
                strokeWidth={0}
                fill="currentColor"
                className="text-luxury-gold"
              />
              <span className="text-5xl font-serif italic text-luxury-black leading-none">
                {RATING.overall.toFixed(1)}
              </span>
              <span className="text-sm text-luxury-black/50 font-serif italic">
                / 5
              </span>
            </div>
            <p className="mt-3 text-[11px] uppercase tracking-[0.25em] text-luxury-black/55">
              {RATING.count} verified reviews
            </p>
            {RATING.superhost && (
              <div className="mt-5 pt-5 border-t border-luxury-black/10 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] font-bold text-luxury-black">
                <BadgeCheck
                  size={14}
                  className="text-luxury-gold"
                  strokeWidth={2}
                />
                Superhost &middot; {CONTACT.monthsHosting} mo. hosting
              </div>
            )}
          </div>
        </div>

        {/* Category breakdown */}
        <div className="border-y border-luxury-black/10 py-8 md:py-10 mb-14 md:mb-20 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8">
          {RATING.categories.map((c) => (
            <div key={c.label}>
              <span className="block text-[10px] uppercase tracking-[0.3em] text-luxury-black/50 mb-2">
                {c.label}
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl md:text-3xl font-serif italic text-luxury-black leading-none">
                  {c.value.toFixed(1)}
                </span>
                <span className="text-[10px] text-luxury-black/40">/ 5</span>
              </div>
              {/* tiny bar */}
              <div className="mt-3 h-[2px] bg-luxury-black/10 overflow-hidden">
                <div
                  className="h-full bg-luxury-gold"
                  style={{ width: `${(c.value / 5) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Review cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {REVIEWS.map((review) => (
            <article
              key={`${review.name}-${review.when}`}
              className="bg-luxury-cream border border-luxury-black/[0.06] p-7 md:p-8 relative"
            >
              <Quote
                size={28}
                strokeWidth={1}
                className="absolute top-6 right-6 text-luxury-gold/40"
                aria-hidden="true"
              />

              <div className="flex items-center gap-4 mb-5">
                <div
                  aria-hidden="true"
                  className="w-11 h-11 rounded-full bg-luxury-gold/15 text-luxury-gold flex items-center justify-center text-xs font-bold tracking-wider"
                >
                  {getInitials(review.name)}
                </div>
                <div className="space-y-0.5">
                  <p className="text-base md:text-lg font-serif italic text-luxury-black leading-none">
                    {review.name}
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-luxury-black/45">
                    {review.when} &middot; {review.tenure}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 mb-4 text-luxury-gold">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star
                    key={i}
                    size={12}
                    strokeWidth={0}
                    fill="currentColor"
                  />
                ))}
              </div>

              <p className="text-sm md:text-[15px] text-luxury-black/75 leading-relaxed">
                &ldquo;{review.text}&rdquo;
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 md:mt-16 text-center">
          <a
            href={CONTACT.airbnbUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.25em] font-bold text-luxury-black hover:text-luxury-gold transition-colors"
          >
            <span>Read all {RATING.count} reviews on Airbnb</span>
            <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>
    </section>
  );
}
