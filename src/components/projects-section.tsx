import { ArrowUpRight } from "lucide-react";

interface Project {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  features: string[];
  github: string;
  demo: string;
  demoLabel?: string;
  status: string;
}

interface ProjectsSectionProps {
  professional: { title: string; area: string; description: string }[];
  personal: Project[];
}

export function ProjectsSection({ professional, personal }: ProjectsSectionProps) {
  return (
    <section id="projects" className="portfolio-section bg-muted" aria-label="Projects">
      <div className="portfolio-shell">
        <h2 className="portfolio-heading mb-8">Professional projects</h2>
        <div className="overflow-hidden rounded-xl border border-border bg-card">
          {professional.map((project) => (
            <article key={project.title} className="grid items-baseline gap-3 border-b border-border p-5 last:border-b-0 sm:p-7 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-8">
              <div>
                <p className="portfolio-label mb-2">{project.area}</p>
                <h3 className="text-2xl font-semibold tracking-tight">{project.title}</h3>
              </div>
              <p className="leading-relaxed text-muted-foreground">{project.description}</p>
            </article>
          ))}
        </div>

        <h2 className="portfolio-heading mt-12 mb-8 sm:mt-16">Personal projects</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {personal.map((project) => {
            const demo = project.demo.trim();

            return (
              <article key={project.title} className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-card">
                <div className="flex flex-1 flex-col p-5 sm:p-7">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="portfolio-label mb-2">{project.status}</p>
                      <h3 className="text-2xl font-semibold tracking-tight">{project.title}</h3>
                    </div>
                    <img
                      src={project.image || `${import.meta.env.BASE_URL}placeholder.svg`}
                      alt=""
                      width={112}
                      height={112}
                      loading="lazy"
                      className="size-20 shrink-0 rounded-lg bg-muted object-contain p-1 sm:size-28"
                    />
                  </div>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{project.description}</p>
                  <ul className="portfolio-tags mt-5" aria-label="Technologies">
                    {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                  </ul>
                  <details className="mt-5 text-sm">
                    <summary className="cursor-pointer font-medium hover:text-primary">Project features</summary>
                    <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground marker:text-primary">
                      {project.features.map((feature) => <li key={feature}>{feature}</li>)}
                    </ul>
                  </details>
                  <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-6 text-sm">
                    <a className="portfolio-link font-semibold" href={project.github} target="_blank" rel="noreferrer">
                      View source <ArrowUpRight aria-hidden="true" />
                    </a>
                    {demo && demo !== project.github && (
                      <a className="portfolio-link font-semibold" href={demo} target="_blank" rel="noreferrer">
                        {project.demoLabel ?? "View demo"} <ArrowUpRight aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
