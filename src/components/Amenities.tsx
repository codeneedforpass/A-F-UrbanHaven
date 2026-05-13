import {
  Wifi,
  Tv,
  Gamepad2,
  Utensils,
  Snowflake,
  ShieldCheck,
} from "lucide-react";

const AMENITIES = [
  {
    icon: Wifi,
    title: "300 Mbps Fiber WiFi",
    desc: "Symmetrical fiber for video calls, streaming, and real WFH days.",
  },
  {
    icon: Tv,
    title: "50\u201D Smart TV",
    desc: "Netflix and Disney+ pre-loaded — bring your own logins or use ours.",
  },
  {
    icon: Gamepad2,
    title: "PS4, Karaoke & Games",
    desc: "Arcade, board games, books, and a karaoke setup for slower evenings.",
  },
  {
    icon: Utensils,
    title: "Fully-Stocked Kitchen",
    desc: "Induction cooker, rice cooker, microwave, fridge, complete kitchenware.",
  },
  {
    icon: Snowflake,
    title: "Air Conditioning",
    desc: "Window AC in both bedrooms plus dedicated work desks throughout.",
  },
  {
    icon: ShieldCheck,
    title: "24/7 Building Security",
    desc: "Secure community gate, guarded lobby, parks within the property.",
  },
];

export default function Amenities() {
  return (
    <section
      id="amenities"
      className="py-24 md:py-32 bg-white border-y border-luxury-black/5"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-14 md:mb-20 max-w-2xl mx-auto">
          <span className="text-xs uppercase tracking-[0.3em] text-luxury-gold font-bold mb-4 block">
            02 / Amenities
          </span>
          <h3 className="text-4xl md:text-5xl text-luxury-black leading-tight mb-4">
            Everything You Need,{" "}
            <span className="italic font-light">Nothing You Don&rsquo;t.</span>
          </h3>
          <p className="text-sm md:text-base text-luxury-black/55">
            A practical list of what&rsquo;s actually in the unit and around
            the building.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {AMENITIES.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="bg-luxury-cream rounded-2xl p-8 hover:shadow-lg transition-shadow duration-300 border border-luxury-black/[0.04]"
            >
              <div className="w-12 h-12 rounded-full bg-luxury-gold/15 text-luxury-gold flex items-center justify-center mb-6">
                <Icon size={22} strokeWidth={1.5} />
              </div>
              <h4 className="text-2xl text-luxury-black mb-3">{title}</h4>
              <p className="text-sm text-luxury-black/60 leading-relaxed">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
