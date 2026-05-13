import { useEffect, useId, useRef, useState } from "react";
import {
  ChevronDown,
  Mail,
  Phone,
  Facebook,
  Home,
  MapPin,
} from "lucide-react";
import { CONTACT } from "../lib/data";

type Variant = "circle" | "outline";

type ContactDropdownProps = {
  variant?: Variant;
};

export default function ContactDropdown({
  variant = "outline",
}: ContactDropdownProps) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const isDark = variant === "circle";

  useEffect(() => {
    if (!open) return;
    const onMouseDown = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        // Prevent any ancestor handlers (e.g. parent modal's window-level ESC)
        // from also firing — they would dismiss the modal underneath.
        e.stopPropagation();
      }
    };
    document.addEventListener("mousedown", onMouseDown);
    // Capture phase so we run before window-level listeners attached by parents
    document.addEventListener("keydown", onKey, true);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKey, true);
    };
  }, [open]);

  const items = [
    {
      icon: Facebook,
      label: "Facebook Page",
      sub: "facebook.com/aandfurbanhaven",
      href: CONTACT.facebookUrl,
      external: true,
    },
    {
      icon: Home,
      label: "Book on Airbnb",
      sub: "Live rates & calendar",
      href: CONTACT.airbnbUrl,
      external: true,
    },
    {
      icon: Mail,
      label: CONTACT.email,
      sub: "Email the hosts",
      href: `mailto:${CONTACT.email}`,
    },
    {
      icon: Phone,
      label: CONTACT.phonePrimary.number,
      sub: `${CONTACT.phonePrimary.name} \u00B7 Call or Viber`,
      href: `tel:${CONTACT.phonePrimary.number.replace(/\s/g, "")}`,
    },
    {
      icon: MapPin,
      label: "See all contact info",
      sub: "Scroll to footer",
      href: "#contact",
      jumpsInPage: true,
    },
  ];

  const handleItemClick = () => setOpen(false);

  return (
    <div
      ref={wrapperRef}
      className={variant === "outline" ? "w-full" : "inline-block"}
    >
      {variant === "circle" ? (
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-haspopup="menu"
          aria-controls={menuId}
          className="group inline-flex items-center gap-6"
        >
          <span
            className={`w-14 h-14 rounded-full border flex items-center justify-center transition-colors duration-500 ${
              open
                ? "bg-luxury-gold border-luxury-gold text-luxury-black"
                : "border-luxury-cream/25 text-luxury-cream group-hover:bg-luxury-gold group-hover:border-luxury-gold group-hover:text-luxury-black"
            }`}
          >
            <ChevronDown
              size={18}
              className={`transition-transform duration-300 ${
                open ? "rotate-180" : ""
              }`}
            />
          </span>
          <span className="uppercase tracking-[0.2em] text-xs font-bold">
            Message the Hosts
          </span>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-haspopup="menu"
          aria-controls={menuId}
          className={`group/btn inline-flex items-center justify-between w-full px-6 py-4 border border-luxury-black text-[11px] uppercase tracking-[0.25em] font-bold transition-colors duration-300 ${
            open
              ? "bg-luxury-black text-luxury-cream"
              : "text-luxury-black hover:bg-luxury-black hover:text-luxury-cream"
          }`}
        >
          <span>Message the Hosts</span>
          <ChevronDown
            size={14}
            className={`transition-transform duration-300 ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>
      )}

      <div
        className="contact-menu-wrap"
        data-open={open ? "true" : "false"}
      >
        <div className="contact-menu-inner">
          {isDark ? (
            /* Editorial expansion — matches the dark Narrative section's visual language */
            <ul
              id={menuId}
              role="menu"
              aria-label="Contact the hosts"
              className="mt-6 border-t border-luxury-cream/15"
            >
              {items.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.label}
                    role="none"
                    className="border-b border-luxury-cream/10"
                  >
                    <a
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={
                        item.external ? "noopener noreferrer" : undefined
                      }
                      onClick={handleItemClick}
                      role="menuitem"
                      className="group/item flex items-center gap-6 py-4"
                    >
                      <span className="w-10 h-10 rounded-full border border-luxury-cream/25 flex items-center justify-center text-luxury-cream/85 group-hover/item:bg-luxury-gold group-hover/item:border-luxury-gold group-hover/item:text-luxury-black transition-colors duration-300 shrink-0">
                        <Icon size={14} strokeWidth={1.75} />
                      </span>
                      <div className="flex-1 min-w-0">
                        <span className="block text-xs uppercase tracking-[0.2em] font-bold text-luxury-cream group-hover/item:text-luxury-gold transition-colors">
                          {item.label}
                        </span>
                        <span className="block text-[10px] uppercase tracking-widest text-luxury-cream/55 mt-1.5">
                          {item.sub}
                        </span>
                      </div>
                    </a>
                  </li>
                );
              })}
            </ul>
          ) : (
            /* Compact panel — for the cream Dossier modal */
            <ul
              id={menuId}
              role="menu"
              aria-label="Contact the hosts"
              className="mt-3 shadow-2xl border bg-luxury-cream text-luxury-black border-luxury-black/10 w-full"
            >
              {items.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.label}
                    role="none"
                    className="border-b last:border-b-0 border-luxury-black/[0.06]"
                  >
                    <a
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={
                        item.external ? "noopener noreferrer" : undefined
                      }
                      onClick={handleItemClick}
                      role="menuitem"
                      className="flex items-start gap-3 px-5 py-3.5 transition-colors hover:bg-luxury-gold/10"
                    >
                      <span className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-luxury-gold bg-luxury-gold/15">
                        <Icon size={14} strokeWidth={1.75} />
                      </span>
                      <div className="flex-1 min-w-0">
                        <span className="block text-sm leading-snug truncate text-luxury-black">
                          {item.label}
                        </span>
                        <span className="block text-[10px] uppercase tracking-widest mt-0.5 truncate text-luxury-black/45">
                          {item.sub}
                        </span>
                      </div>
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
