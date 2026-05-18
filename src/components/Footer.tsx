/**
 * SECTION: Footer — dark.
 */
import { site } from "@/config/site";

const Footer = () => {
  return (
    <footer className="bg-surface-dark text-white">
      <div className="section-container py-12 sm:py-14 md:py-20">
        <div className="grid sm:grid-cols-2 md:grid-cols-12 gap-8 md:gap-10 items-start">
          <div className="sm:col-span-2 md:col-span-5">
            <a href="/" className="mb-4 inline-flex items-center gap-3 text-white">
              <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-primary text-sm font-bold text-primary-foreground">
                B
              </span>
              <span>
                <span className="block text-sm font-semibold uppercase leading-none tracking-[0.08em]">
                  Bilal
                </span>
                <span className="mt-1 block text-[10px] font-semibold uppercase leading-none text-white/60">
                  Concrete & Masonry
                </span>
              </span>
            </a>
            <p className="text-sm text-white/70 leading-relaxed max-w-sm">
              {site.name}. {site.tagline}
            </p>
          </div>
          <div className="md:col-span-3 md:col-start-7">
            <p className="text-xs font-semibold text-white mb-3 sm:mb-4 font-sans uppercase">Navigate</p>
            <div className="space-y-2.5">
              {[
                { label: "Services", href: "#services" },
                { label: "About", href: "#about" },
                { label: "Work", href: "#work" },
                { label: "Reviews", href: "#reviews" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block text-sm text-white/70 hover:text-white transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          <div className="md:col-span-3 md:col-start-10">
            <p className="text-xs font-semibold text-white mb-3 sm:mb-4 font-sans uppercase">Contact</p>
            <div className="space-y-2.5 text-sm text-white/70">
              <a href={site.contact.phoneHref} className="block hover:text-white transition-colors duration-200">
                {site.contact.phone}
              </a>
              <a
                href={site.contact.mapsHref}
                target="_blank"
                rel="noreferrer"
                className="block text-xs leading-relaxed pt-1 hover:text-white transition-colors duration-200"
              >
                {site.contact.address}
              </a>
              <div className="space-y-1 pt-1 text-xs leading-relaxed">
                {site.contact.hours.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="mt-10 sm:mt-14 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-white/60">
          <span>Copyright {new Date().getFullYear()} {site.name}. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
