/**
 * SECTION: Navbar — dark with logo image.
 */
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "@/config/site";
import logoDesktop from "@/assets/logo-desktop.png";
import logoMobile from "@/assets/logo-mobile.jpg";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-surface-dark border-b border-white/10" id="home">
      <div className="section-container flex items-center justify-between h-16 md:h-20">
        <a href="/" className="flex items-center">
          <img src={logoDesktop} alt={site.name} className="hidden md:block h-9 w-auto" />
          <img src={logoMobile} alt={site.name} className="md:hidden h-10 w-10 rounded-sm object-cover" />
        </a>

        <div className="hidden md:flex items-center gap-10">
          {site.nav.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-white/70 transition-colors duration-200 hover:text-white tracking-wide"
            >
              {link.label}
            </a>
          ))}
          <a
            href={site.cta.primary.href}
            className="text-sm font-semibold text-primary-foreground bg-primary px-5 py-2.5 rounded-sm transition-opacity duration-200 hover:opacity-90 tracking-wide uppercase"
          >
            {site.cta.primary.label}
          </a>
        </div>

        <button
          className="md:hidden text-white p-2 -mr-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-surface-dark border-t border-white/10 px-4 pb-5 pt-3">
          {site.nav.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-3.5 text-sm font-medium text-white/70 transition-colors duration-200 hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <a
            href={site.cta.primary.href}
            onClick={() => setOpen(false)}
            className="mt-4 block text-center text-sm font-semibold text-primary-foreground bg-primary px-5 py-3.5 rounded-sm uppercase tracking-wide"
          >
            {site.cta.primary.label}
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
