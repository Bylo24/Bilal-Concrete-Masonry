/**
 * SECTION: Footer — dark.
 */
import { site } from "@/config/site";
import logoDesktop from "@/assets/logo-desktop.png";

const Footer = () => {
  return (
    <footer className="bg-surface-dark text-white">
      <div className="section-container py-12 sm:py-14 md:py-20">
        <div className="grid sm:grid-cols-2 md:grid-cols-12 gap-8 md:gap-10 items-start">
          <div className="sm:col-span-2 md:col-span-5">
            <img src={logoDesktop} alt={site.name} className="h-9 w-auto mb-4" />
            <p className="text-sm text-white/70 leading-relaxed max-w-sm">
              SolidEdge Concrete Ltd. Serving Calgary and surrounding areas.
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
              <p className="text-xs leading-relaxed pt-1">{site.contact.location}</p>
            </div>
          </div>
        </div>
        <div className="mt-10 sm:mt-14 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-white/60">
          <span>Copyright {new Date().getFullYear()} SolidEdge Concrete Ltd. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
