import { ArrowUp, ArrowUpRight } from "lucide-react";

interface FooterProps {
  data: {
    name: string;
    social: { github: string; linkedin: string };
  };
}

export function Footer({ data }: FooterProps) {
  return (
    <footer className="border-t border-border">
      <div className="portfolio-shell flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-6 text-sm">
        <p className="text-muted-foreground">© {new Date().getFullYear()} {data.name}</p>
        <div className="flex flex-wrap gap-x-5 gap-y-3">
          <a className="portfolio-link" href={data.social.github} target="_blank" rel="noreferrer">GitHub</a>
          <a className="portfolio-link" href={data.social.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="portfolio-link" href="https://github.com/sponsors/chvvkrishnakumar" target="_blank" rel="noreferrer">
            Sponsor <ArrowUpRight aria-hidden="true" />
          </a>
          <a className="portfolio-link" href="#top">Back to top <ArrowUp aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
