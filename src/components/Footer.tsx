import {
  Instagram,
  Facebook,
  MapPin,
  Phone,
  Mail,
  ExternalLink,
} from "lucide-react";
import Logo from "./Logo";
import { CONTACT } from "../lib/data";

export default function Footer() {
  return (
    <footer id="contact" className="bg-luxury-cream pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-14 md:gap-16 mb-20 md:mb-24">
          <div className="md:col-span-2">
            <Logo className="text-3xl" taglineClassName="text-xs" />
            <p className="text-luxury-black/55 max-w-sm text-sm leading-relaxed mt-8 mb-8">
              A two-bedroom condo at Urban Deca Homes Ortigas, hosted with care
              by Albert &amp; Fatima. Calm, fully equipped, and a short ride
              from everywhere that matters in Metro Manila.
            </p>
            <div className="flex space-x-6">
              <a
                href={CONTACT.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-luxury-black/45 hover:text-luxury-gold transition-colors"
              >
                <Facebook size={20} strokeWidth={1.5} />
              </a>
              <a
                href={CONTACT.airbnbUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Airbnb listing"
                className="text-luxury-black/45 hover:text-luxury-gold transition-colors inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest font-bold"
              >
                Airbnb
                <ExternalLink size={12} />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="text-luxury-black/45 hover:text-luxury-gold transition-colors"
              >
                <Instagram size={20} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-luxury-black font-bold mb-8">
              Quick Access
            </h4>
            <ul className="space-y-4 text-xs uppercase tracking-widest text-luxury-black/55">
              <li>
                <a
                  href={CONTACT.airbnbUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-luxury-black transition-colors inline-flex items-center gap-2"
                >
                  Book on Airbnb
                  <ExternalLink size={11} className="text-luxury-gold" />
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-luxury-black transition-colors inline-flex items-center gap-2"
                >
                  Facebook Page
                  <ExternalLink size={11} className="text-luxury-gold" />
                </a>
              </li>
              <li>
                <a
                  href="#amenities"
                  className="hover:text-luxury-black transition-colors"
                >
                  House &amp; Amenities
                </a>
              </li>
              <li>
                <a
                  href="#location"
                  className="hover:text-luxury-black transition-colors"
                >
                  Getting Here
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-luxury-black font-bold mb-8">
              Get in Touch
            </h4>
            <ul className="space-y-4 text-xs uppercase tracking-widest text-luxury-black/55">
              <li className="flex items-start">
                <MapPin
                  size={12}
                  className="mr-3 mt-0.5 text-luxury-gold shrink-0"
                />
                <span>{CONTACT.address}</span>
              </li>
              <li className="flex items-start min-w-0">
                <Phone
                  size={12}
                  className="mr-3 mt-0.5 text-luxury-gold shrink-0"
                />
                <a
                  href={`tel:${CONTACT.phonePrimary.number.replace(/\s/g, "")}`}
                  className="hover:text-luxury-black transition-colors min-w-0"
                >
                  {CONTACT.phonePrimary.number}
                  <span className="block normal-case tracking-normal text-[10px] text-luxury-black/40 mt-0.5">
                    {CONTACT.phonePrimary.name} · Call / Viber
                  </span>
                </a>
              </li>
              <li className="flex items-start min-w-0">
                <Phone
                  size={12}
                  className="mr-3 mt-0.5 text-luxury-gold shrink-0"
                />
                <a
                  href={`tel:${CONTACT.phoneSecondary.number.replace(/\s/g, "")}`}
                  className="hover:text-luxury-black transition-colors min-w-0"
                >
                  {CONTACT.phoneSecondary.number}
                  <span className="block normal-case tracking-normal text-[10px] text-luxury-black/40 mt-0.5">
                    {CONTACT.phoneSecondary.name}
                  </span>
                </a>
              </li>
              <li className="flex items-start min-w-0">
                <Mail
                  size={12}
                  className="mr-3 mt-0.5 text-luxury-gold shrink-0"
                />
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="hover:text-luxury-black transition-colors normal-case tracking-normal text-sm break-all min-w-0"
                >
                  {CONTACT.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-luxury-black/10 pt-10 flex flex-col md:flex-row md:justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-luxury-black/35 text-center md:text-left">
          <p>
            &copy; {new Date().getFullYear()} {CONTACT.brand} &middot;{" "}
            {CONTACT.region}. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 md:gap-x-12">
            <span>Hosted by Albert &amp; Fatima</span>
            <a
              href={CONTACT.airbnbUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-luxury-black transition-colors"
            >
              Powered by Airbnb
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
