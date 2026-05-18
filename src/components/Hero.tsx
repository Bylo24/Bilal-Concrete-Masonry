/**
 * SECTION: Hero — dark with background image and overlay.
 */
import { hero } from "@/config/site";

const Hero = () => {
  return (
    <section className="relative isolate flex items-end min-h-[82svh] md:min-h-[90svh] pt-24 md:pt-32 pb-12 sm:pb-16 md:pb-20 overflow-hidden bg-surface-dark text-white">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src={hero.backgroundImage}
          alt=""
          className="w-full h-full object-cover object-center"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-surface-dark via-surface-dark/80 to-surface-dark/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-dark/75 via-transparent to-surface-dark/35" />
      </div>

      <div className="section-container w-full relative z-10">
        <div className="max-w-5xl">
          <span className="reveal-up text-[10px] sm:text-xs font-semibold uppercase text-white/70 mb-5 sm:mb-6 block font-sans">
            {hero.eyebrow}
          </span>
          <h1 className="reveal-up delay-100 font-display text-[3.15rem] sm:text-6xl md:text-7xl lg:text-[6.25rem] leading-[0.93] md:leading-[0.9] text-white mb-5 sm:mb-6 max-w-4xl">
            {hero.headline}
          </h1>
          <p className="reveal-up delay-200 text-base sm:text-lg md:text-xl text-white/80 leading-relaxed max-w-2xl mb-8 sm:mb-10 font-light">
            {hero.subhead}
          </p>
          <div className="reveal-up delay-300 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <a
              href={hero.primaryCta.href}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-3 bg-primary text-primary-foreground px-8 py-4 text-sm font-semibold uppercase rounded-sm transition-opacity duration-200 hover:opacity-90"
            >
              {hero.primaryCta.label}
            </a>
            <a
              href={hero.secondaryCta.href}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-3 border border-white text-white px-8 py-4 text-sm font-semibold uppercase rounded-sm transition-colors duration-200 hover:bg-white hover:text-surface-dark"
            >
              {hero.secondaryCta.label}
            </a>
          </div>
        </div>

        <div className="reveal-up delay-500 mt-12 sm:mt-16 pt-5 border-t border-white/20 grid gap-3 sm:flex sm:flex-wrap sm:items-center sm:gap-x-10 text-[10px] sm:text-xs text-white/70 uppercase font-semibold">
          {hero.trustSignals.map((signal) => (
            <span key={signal}>{signal}</span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
