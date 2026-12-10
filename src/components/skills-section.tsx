interface SkillsSectionProps {
  data: {
    technical: { name: string; category: string }[];
    soft: string[];
  };
}

export function SkillsSection({ data }: SkillsSectionProps) {
  const technicalSkills = data.technical.reduce((groups, { name, category }) => {
    const skills = groups.get(category) ?? [];
    skills.push(name);
    groups.set(category, skills);
    return groups;
  }, new Map<string, string[]>());

  return (
    <section id="skills" className="portfolio-section bg-muted" aria-labelledby="skills-heading">
      <div className="portfolio-shell">
        <h2 id="skills-heading" className="portfolio-heading mb-8">Skills</h2>
        <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {[...technicalSkills, ["Collaboration", data.soft] as const].map(([category, skills]) => (
            <div key={category} className="border-t border-border pt-4">
              <dt className="font-semibold">{category}</dt>
              <dd className="mt-2 leading-relaxed text-muted-foreground">{skills.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
