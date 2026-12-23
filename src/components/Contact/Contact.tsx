import { useState } from "react";
import { Mail, FileText, Copy, Check } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../ui/BrandIcons";
import { ConstellationField } from "../ui/ConstellationField";
import { SHOWCASE_FILES } from "../../data/showcase";

const EMAIL = "tamhanetejas1209@gmail.com";

const LINKS = [
  { label: "GitHub", href: "https://github.com/Tejas123png", icon: GithubIcon },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/tejas-tamhane-6a0b5a330", icon: LinkedinIcon },
  { label: "Resume", href: SHOWCASE_FILES.resume, icon: FileText, download: true },
];

export function Contact() {
  const [showEmail, setShowEmail] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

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

          <button
            type="button"
            onClick={() => setShowEmail((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-md border border-[var(--color-border)] px-5 py-2.5 text-sm font-medium text-[var(--color-text)] transition-colors hover:border-[var(--color-secondary)] hover:text-[var(--color-secondary)]"
          >
            <Mail size={16} />
            Email
          </button>
        </div>

        {showEmail && (
          <div className="mt-5 inline-flex items-center gap-3 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 font-mono text-sm text-[var(--color-text)]">
            <a
              href={`mailto:${EMAIL}`}
              className="transition-colors hover:text-[var(--color-secondary)]"
            >
              {EMAIL}
            </a>
            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copy email address"
              className="text-[var(--color-muted)] transition-colors hover:text-[var(--color-secondary)]"
            >
              {copied ? <Check size={15} /> : <Copy size={15} />}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
