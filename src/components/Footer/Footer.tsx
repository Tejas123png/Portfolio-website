import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../ui/BrandIcons";
import { ConstellationField } from "../ui/ConstellationField";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-[var(--color-border)] container-px py-10">
      <ConstellationField />
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <p className="font-display text-sm font-semibold tracking-[0.2em] text-[var(--color-text)]">
            TEJAS TAMHANE
          </p>
          <p className="text-xs text-[var(--color-muted)]">
            Software Developer • Engineering Student
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/Tejas123png"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-[var(--color-muted)] transition-colors hover:text-[var(--color-text)]"
          >
            <GithubIcon width={17} height={17} />
          </a>
          <a
            href="https://www.linkedin.com/in/tejas-tamhane-6a0b5a330"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-[var(--color-muted)] transition-colors hover:text-[var(--color-text)]"
          >
            <LinkedinIcon width={17} height={17} />
          </a>
          <a
            href="mailto:tamhanetejas1209@gmail.com"
            aria-label="Email"
            className="text-[var(--color-muted)] transition-colors hover:text-[var(--color-text)]"
          >
            <Mail size={17} />
          </a>
        </div>

        <p className="font-mono text-[11px] text-[var(--color-muted-2)]">
          © {year} Tejas · Built with React, Three.js and curiosity.
        </p>
      </div>
    </footer>
  );
}
