import { ArrowDownRight, ArrowUpRight, Download, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeroSectionProps {
  data: {
    name: string;
    title: string;
    tagline: string;
    location: string;
    avatar: string;
    social: { github: string; linkedin: string };
  };
}

export function HeroSection({ data }: HeroSectionProps) {
  return (
    <section id="top" className="portfolio-shell grid items-center gap-8 py-12 sm:py-16 md:grid-cols-[1fr_0.55fr] md:gap-12 lg:gap-24 lg:py-20" aria-labelledby="hero-heading">
      <div>
        <p className="portfolio-label mb-4">{data.title}</p>
        <h1 id="hero-heading" className="max-w-[12ch] text-[clamp(2.7rem,7vw,5.25rem)] leading-[0.99] font-semibold tracking-[-0.055em] text-balance">
          {data.name}
        </h1>
        <p className="mt-6 max-w-[42ch] text-lg leading-relaxed text-muted-foreground sm:text-xl">
          {data.tagline}
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Button asChild size="lg" className="h-11 shadow-none">
            <a href="#projects">View projects <ArrowDownRight aria-hidden="true" /></a>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-11 shadow-none">
            <a href="#contact">Get in touch</a>
          </Button>
        </div>
        <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <a
            className="portfolio-link font-semibold"
            href={`${import.meta.env.BASE_URL}CH-V-V-Krishna-Kumar-Resume.pdf`}
            download
          >
            Download résumé (PDF) <Download aria-hidden="true" />
          </a>
          <a className="portfolio-link" href={data.social.github} target="_blank" rel="noreferrer">
            GitHub <ArrowUpRight aria-hidden="true" />
          </a>
          <a className="portfolio-link" href={data.social.linkedin} target="_blank" rel="noreferrer">
            LinkedIn <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>

      <figure className="w-full max-w-[16rem] sm:max-w-[19rem] md:justify-self-end lg:max-w-[21rem]">
        <img
          src={data.avatar}
          alt={data.name}
          width={1254}
          height={1254}
          fetchPriority="high"
          className="aspect-square w-full rounded-xl object-cover"
        />
        <figcaption className="mt-3.5 flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="size-4" aria-hidden="true" /> {data.location}
        </figcaption>
      </figure>
    </section>
  );
}
