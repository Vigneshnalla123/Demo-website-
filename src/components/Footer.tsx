import { Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { useRestaurant } from '../context/RestaurantContext';
import { scrollToSection } from '../utils/formatters';
import { BrandMark } from './BrandMark';

export function Footer() {
  const { config } = useRestaurant();

  return (
    <footer className="bg-brand-charcoal text-brand-ivory border-t border-brand-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#home');
              }}
              className="inline-flex items-center gap-3"
            >
              <BrandMark monogram={config.brand.monogram} tone="light" />
              <span className="font-editorial text-2xl font-semibold text-brand-white">
                {config.brand.name}
              </span>
            </a>

            <p className="text-sm text-brand-beige/75 leading-relaxed max-w-sm">
              {config.brand.footerIntro}
            </p>

            <div className="pt-2 flex items-center gap-4">
              <a
                href={config.contact.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 inline-flex items-center justify-center border border-brand-white/20 text-brand-ivory hover:border-brand-gold hover:text-brand-gold transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={config.contact.social.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 inline-flex items-center justify-center border border-brand-white/20 text-brand-ivory hover:border-brand-gold hover:text-brand-gold transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xs font-semibold tracking-[0.18em] uppercase text-brand-gold">
              Explore
            </h2>
            <ul className="space-y-2.5 text-sm text-brand-beige/80">
              {config.navigation.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="hover:text-brand-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#reservations"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('#reservations');
                  }}
                  className="hover:text-brand-white transition-colors"
                >
                  Reservations
                </a>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-xs font-semibold tracking-[0.18em] uppercase text-brand-gold">
              Hours
            </h2>
            <dl className="space-y-2.5 text-sm text-brand-beige/80">
              {config.contact.openingHours.map((entry) => (
                <div key={entry.days}>
                  <dt className="font-medium text-brand-white">{entry.days}</dt>
                  <dd className="text-xs text-brand-beige/70 tabular-nums mt-0.5">
                    {entry.hours}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Address & Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-xs font-semibold tracking-[0.18em] uppercase text-brand-gold">
              Contact
            </h2>
            <div className="space-y-3 text-sm text-brand-beige/80">
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-brand-gold shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <address className="not-italic leading-relaxed">
                  {config.contact.addressLines.join(', ')}, {config.contact.cityCountry}
                </address>
              </div>

              <a
                href={`tel:${config.contact.phoneRaw}`}
                className="flex items-center gap-2.5 hover:text-brand-white transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-brand-gold shrink-0" aria-hidden="true" />
                <span>{config.contact.phoneDisplay}</span>
              </a>

              <a
                href={`mailto:${config.contact.email}`}
                className="flex items-center gap-2.5 hover:text-brand-white transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-brand-gold shrink-0" aria-hidden="true" />
                <span>{config.contact.email}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Quiet Copyright Bar */}
        <div className="mt-14 pt-6 border-t border-brand-white/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-brand-beige/60">
          <p>
            © {new Date().getFullYear()} {config.brand.copyrightText}
          </p>
          <p>Configurable Hospitality Architecture · Sample Showcase</p>
        </div>
      </div>
    </footer>
  );
}
