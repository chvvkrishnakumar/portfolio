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
  data: Project[];
}

export function ProjectsSection({ data }: ProjectsSectionProps) {
  return (
    <section id="projects" className="portfolio-section bg-muted" aria-labelledby="projects-heading">
      <div className="portfolio-shell">
        <h2 id="projects-heading" className="portfolio-heading mb-8">Selected projects</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {data.map((project) => {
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
