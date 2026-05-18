/**
 * SECTION: Navbar — dark with logo image.
 */
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "@/config/site";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-surface-dark border-b border-white/10" id="home">
      <div className="section-container flex items-center justify-between h-16 md:h-20">
        <a href="/" className="flex items-center gap-3 text-white">
          <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-primary text-sm font-bold text-primary-foreground">
            B
          </span>
          <span className="hidden sm:block">
            <span className="block text-sm font-semibold uppercase leading-none tracking-[0.08em]">
              Bilal
            </span>
            <span className="mt-1 block text-[10px] font-semibold uppercase leading-none text-white/60">
              Concrete & Masonry
            </span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-7 lg:gap-9">
          {site.nav.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-white/70 transition-colors duration-200 hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <a
            href={site.cta.primary.href}
            className="text-sm font-semibold text-primary-foreground bg-primary px-5 py-2.5 rounded-sm transition-opacity duration-200 hover:opacity-90 uppercase"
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
            className="mt-4 block text-center text-sm font-semibold text-primary-foreground bg-primary px-5 py-3.5 rounded-sm uppercase"
          >
            {site.cta.primary.label}
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
