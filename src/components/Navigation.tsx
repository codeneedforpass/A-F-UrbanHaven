import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "../lib/data";
import Logo from "./Logo";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 md:px-12 flex items-center justify-between ${
          isScrolled
            ? "bg-luxury-cream/85 backdrop-blur-md py-4 border-b border-luxury-black/5"
            : "bg-transparent py-6"
        }`}
      >
        <a href="#top" aria-label="A&F Urban Haven — Home">
          <Logo />
        </a>

        <div className="hidden md:flex space-x-10 lg:space-x-12">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[11px] uppercase tracking-widest font-medium text-luxury-black/70 hover:text-luxury-black transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex items-center space-x-6">
          <a
            href="#contact"
            className="hidden md:inline-block px-6 py-2 border border-luxury-black text-[10px] uppercase tracking-widest font-bold hover:bg-luxury-black hover:text-luxury-cream transition-colors duration-300"
          >
            Inquiry
          </a>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
            className="md:hidden text-luxury-black"
            onClick={() => setMobileMenuOpen((v) => !v)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-luxury-cream flex flex-col items-center justify-center space-y-8 p-6 md:hidden">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-3xl font-serif text-luxury-black"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="px-12 py-4 border border-luxury-black text-xs uppercase tracking-widest font-bold"
          >
            Send Inquiry
          </a>
        </div>
      )}
    </>
  );
}
