interface Experience {
  company: string;
  position: string;
  duration: string;
  location: string;
  description: string;
  achievements: string[];
  technologies: string[];
}

interface ExperienceSectionProps {
  data: Experience[];
}

export function ExperienceSection({ data }: ExperienceSectionProps) {
  return (
    <section id="experience" className="portfolio-section" aria-labelledby="experience-heading">
      <div className="portfolio-shell">
        <h2 id="experience-heading" className="portfolio-heading mb-8">Work experience</h2>
        {data.map((experience) => (
          <article key={experience.company} className="grid gap-4 border-t border-border py-7 md:grid-cols-[14rem_1fr] lg:gap-10">
            <div className="text-sm leading-relaxed">
              <p className="font-semibold">{experience.duration}</p>
              <p className="mt-1 text-muted-foreground">{experience.location}</p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold tracking-tight">{experience.position}</h3>
              <p className="mt-1 font-medium text-primary">{experience.company}</p>
              <p className="mt-4 leading-relaxed text-muted-foreground">{experience.description}</p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 leading-relaxed text-muted-foreground marker:text-primary">
                {experience.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}
              </ul>
              <ul className="portfolio-tags mt-4" aria-label="Technologies">
                {experience.technologies.map((technology) => <li key={technology}>{technology}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
