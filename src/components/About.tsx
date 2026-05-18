/**
 * SECTION: About — story + image + badges.
 */
import { about } from "@/config/site";

const About = () => {
  return (
    <section id="about" className="section-spacing bg-background scroll-mt-20">
      <div className="section-container">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <span className="text-[10px] sm:text-xs font-semibold tracking-[0.25em] uppercase text-muted-foreground mb-3 sm:mb-4 block font-sans">
              {about.eyebrow}
            </span>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-foreground leading-[1] mb-5 sm:mb-6 text-balance">
              {about.heading}
            </h2>
            <div className="h-px bg-primary w-16 mb-6 sm:mb-8" />
            <div className="space-y-4 sm:space-y-5 text-muted-foreground leading-[1.75] text-sm sm:text-base">
              {about.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {about.badges.map((b) => (
                <span
                  key={b}
                  className="inline-flex items-center px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] bg-secondary text-secondary-foreground rounded-sm"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="relative overflow-hidden rounded-sm bg-muted aspect-[4/5] md:aspect-[5/6]">
              <img
                src={about.image}
                alt="Concrete construction site"
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
