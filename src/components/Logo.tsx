type LogoProps = {
  className?: string;
  taglineClassName?: string;
  variant?: "dark" | "light";
};

export default function Logo({
  className = "text-xl md:text-2xl",
  taglineClassName = "text-[10px] md:text-xs",
  variant = "dark",
}: LogoProps) {
  const primary =
    variant === "dark" ? "text-luxury-black" : "text-luxury-cream";

  return (
    <div
      className={`font-serif tracking-tighter flex flex-col leading-none ${className}`}
    >
      <span className={`font-bold ${primary}`}>A&amp;F</span>
      <span
        className={`uppercase tracking-[0.4em] text-luxury-gold mt-1 ${taglineClassName}`}
      >
        Urban Haven
      </span>
    </div>
  );
}
