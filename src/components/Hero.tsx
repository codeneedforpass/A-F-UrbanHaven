import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative h-[100svh] min-h-[600px] md:min-h-[720px] flex items-center overflow-hidden bg-luxury-black"
    >
      <div className="absolute inset-0 z-0">
        <img
          src="/hero.png"
          alt="Urban Deca Homes Ortigas — central courtyard and towers"
          className="w-full h-full object-cover opacity-85"
        />
        <div className="hero-overlay absolute inset-0 bg-gradient-to-b from-luxury-black/55 via-luxury-black/10 to-luxury-black/75" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 mt-16 md:mt-20">
        <div className="max-w-4xl">
          <span className="hero-text-shadow inline-flex items-center gap-3 sm:gap-4 text-[10px] uppercase tracking-[0.35em] sm:tracking-[0.4em] text-luxury-cream/85 mb-6 md:mb-8">
            <span className="h-px w-8 sm:w-10 bg-luxury-gold" />
            Holiday Home Rental &middot; Pasig
          </span>

          <h1 className="hero-text-shadow-strong text-5xl sm:text-6xl md:text-[8vw] leading-[0.95] md:leading-[0.9] text-white tracking-tight md:tracking-tighter mb-8 md:mb-10 font-light italic">
            Your Urban <br />
            <span className="font-bold not-italic">Home Away From Home.</span>
          </h1>

          <div className="flex flex-col md:flex-row items-start md:items-center gap-5 md:gap-12">
            <p className="hero-text-shadow text-luxury-cream max-w-sm text-sm leading-relaxed font-light">
              A budget-friendly 2BR condo near Bridgetowne and BGC &mdash;
              comfortable for families, barkadas, and remote workers. Fast
              WiFi, full kitchen, sleeps six.
            </p>

            <a
              href="#collection"
              className="hero-text-shadow group inline-flex items-center gap-4 text-luxury-gold uppercase tracking-[0.2em] text-xs font-bold hover:text-luxury-cream transition-colors duration-300 py-1"
            >
              <span>See the Stay</span>
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-2"
              />
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 right-6 md:right-12 hidden md:flex items-center gap-4 text-luxury-cream/85 hero-text-shadow">
        <span className="text-[10px] uppercase tracking-[0.4em]">Scroll</span>
        <span className="h-px w-12 bg-luxury-cream/60" />
      </div>
    </section>
  );
}
