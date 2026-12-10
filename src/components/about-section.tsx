interface AboutSectionProps {
  data: { bio: string };
  education: { institution: string; degree: string; duration: string }[];
}

export function AboutSection({ data, education }: AboutSectionProps) {
  return (
    <section id="about" className="portfolio-section" aria-labelledby="about-heading">
      <div className="portfolio-shell grid gap-5 md:grid-cols-[14rem_1fr] lg:gap-10">
        <h2 id="about-heading" className="portfolio-heading">About me</h2>
        <div>
          <p className="max-w-[64ch] text-lg leading-relaxed text-muted-foreground">{data.bio}</p>
          <h3 className="mt-6 mb-3 font-semibold">Education</h3>
          {education.map(({ institution, degree, duration }) => (
            <div key={institution} className="border-t border-border py-4">
              <p className="font-medium">{degree}</p>
              <p className="mt-1 text-sm text-muted-foreground">{institution} · {duration}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
