import type { FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface ContactSectionProps {
  data: { availability: string; response_time: string };
  personal: { email: string; phone: string; location: string };
}

export function ContactSection({ data, personal }: ContactSectionProps) {
  const phoneNumber = personal.phone.replace(/\D/g, "");

  function composeMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const subject = encodeURIComponent(String(fields.get("subject")));
    const body = `Name: ${fields.get("name")}\nEmail: ${fields.get("email")}\n\n${fields.get("message")}`;
    const button = (event.nativeEvent as SubmitEvent).submitter;

    if (button?.getAttribute("value") === "whatsapp") {
      const text = encodeURIComponent(`Subject: ${fields.get("subject")}\n\n${body}`);
      window.open(`https://wa.me/${phoneNumber}?text=${text}`, "_blank", "noopener,noreferrer");
      return;
    }

    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section id="contact" className="portfolio-section bg-muted" aria-labelledby="contact-heading">
      <div className="portfolio-shell grid gap-8 md:grid-cols-[0.8fr_1fr] lg:gap-20">
        <div>
          <h2 id="contact-heading" className="portfolio-heading">Get in touch</h2>
          <p className="mt-4 text-lg text-muted-foreground">{data.availability}.</p>
          <dl className="mt-6 space-y-4 text-sm">
            <div>
              <dt className="font-semibold">Email</dt>
              <dd className="mt-1 break-all"><a className="portfolio-link" href={`mailto:${personal.email}`}>{personal.email}</a></dd>
            </div>
            <div>
              <dt className="font-semibold">Phone</dt>
              <dd className="mt-1"><a className="portfolio-link" href={`tel:+${phoneNumber}`}>{personal.phone}</a></dd>
            </div>
            <div>
              <dt className="font-semibold">Location</dt>
              <dd className="mt-1 text-muted-foreground">{personal.location}</dd>
            </div>
          </dl>
          <p className="mt-5 text-sm text-muted-foreground">{data.response_time}.</p>
        </div>

        <form onSubmit={composeMessage} aria-label="Contact message" className="grid min-w-0 gap-4 rounded-xl border border-border bg-card p-5 sm:p-7">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-medium">
              Name
              <Input className="h-11 shadow-none" name="name" autoComplete="name" required />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              Email
              <Input className="h-11 shadow-none" name="email" type="email" autoComplete="email" required />
            </label>
          </div>
          <label className="grid gap-2 text-sm font-medium">
            Subject
            <Input className="h-11 shadow-none" name="subject" required />
          </label>
          <label className="grid gap-2 text-sm font-medium">
            Message
            <Textarea className="min-h-28 shadow-none" name="message" required />
          </label>
          <div className="flex flex-wrap gap-3 pt-1">
            <Button type="submit" value="email" className="h-11 shadow-none">
              Open email draft <ArrowUpRight aria-hidden="true" />
            </Button>
            <Button type="submit" value="whatsapp" variant="outline" className="h-11 shadow-none">
              Open WhatsApp <ArrowUpRight aria-hidden="true" />
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
