import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./theme-toggle";

const navItems = [
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <div className="portfolio-shell flex min-h-17 items-center justify-between gap-4">
        <a href="#top" className="text-base font-semibold tracking-tight hover:text-primary" onClick={() => setIsMobileMenuOpen(false)}>
          Krishna Kumar
        </a>
        <div className="flex items-center gap-2 sm:gap-5">
          <nav
            id="portfolio-navigation"
            aria-label="Main navigation"
            className={`absolute inset-x-0 top-full flex-col gap-1 border-b border-border bg-background px-6 py-3 text-sm md:static md:flex md:flex-row md:items-center md:gap-6 md:border-0 md:bg-transparent md:p-0 ${isMobileMenuOpen ? "flex" : "hidden"}`}
          >
            {navItems.map(({ href, label }) => (
              <a key={href} href={href} className="portfolio-link py-2" onClick={() => setIsMobileMenuOpen(false)}>
                {label}
              </a>
            ))}
          </nav>
          <ThemeToggle />
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-10 md:hidden"
            aria-label={isMobileMenuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="portfolio-navigation"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>
    </header>
  );
}
