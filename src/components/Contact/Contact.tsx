import { Mail, FileText } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../ui/BrandIcons";
import { ConstellationField } from "../ui/ConstellationField";
import { SHOWCASE_FILES } from "../../data/showcase";

const LINKS = [
  { label: "GitHub", href: "https://github.com/Tejas123png", icon: GithubIcon },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/tejas-tamhane-6a0b5a330", icon: LinkedinIcon },
  { label: "Email", href: "mailto:tamhanetejas1209@gmail.com", icon: Mail },
  { label: "Resume", href: SHOWCASE_FILES.resume, icon: FileText, download: true },
];

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden container-px py-24 sm:py-32">
      <ConstellationField />
      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <p className="eyebrow mb-3">// 08 — Contact</p>
        <h2 className="section-title">Let's Build Something</h2>
        <p className="mx-auto mt-5 max-w-md text-[var(--color-muted)] leading-relaxed">
          Interested in working together, discussing a project, or talking
          about technology? Let's connect.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          {LINKS.map(({ label, href, icon: Icon, download }) => (
            <a
              key={label}
              href={href}
              download={download ? true : undefined}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noreferrer" : undefined}
              className="inline-flex items-center gap-2 rounded-md border border-[var(--color-border)] px-5 py-2.5 text-sm font-medium text-[var(--color-text)] transition-colors hover:border-[var(--color-secondary)] hover:text-[var(--color-secondary)]"
            >
              <Icon size={16} />
              {label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
