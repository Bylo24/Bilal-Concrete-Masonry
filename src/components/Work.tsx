/**
 * SECTION: Work — portfolio image grid.
 */
import { work } from "@/config/site";

const Work = () => {
  return (
    <section id="work" className="section-spacing bg-background scroll-mt-20">
      <div className="section-container">
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 mb-10 md:mb-16 lg:items-end">
          <div className="lg:col-span-7">
            <span className="text-[10px] sm:text-xs font-semibold uppercase text-muted-foreground mb-3 sm:mb-4 block font-sans">
              {work.eyebrow}
            </span>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-foreground leading-[1] text-balance">
              {work.heading}
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
              {work.intro}
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 md:gap-6">
          {work.projects.map((project, i) => (
            <a key={i} href={project.href} className="group block">
              <div className="aspect-[4/5] bg-muted rounded-sm overflow-hidden mb-4">
                <img
                  src={project.image}
                  alt={`${project.category} example`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  loading="lazy"
                />
              </div>
              <p className="text-[10px] sm:text-xs uppercase text-muted-foreground font-semibold font-sans">
                {project.category}
              </p>
              <h3 className="font-display text-2xl text-foreground mt-2 leading-none">
                {project.title}
              </h3>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
