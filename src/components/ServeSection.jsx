import { useState } from 'react';
import { SERVE } from '../data/content';
import { CheckIcon, CopyIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons';

export default function ServeSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SERVE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: mailto link remains available
    }
  };

  return (
    <div>
      <div className="grid gap-5 md:grid-cols-12 md:gap-6">
        <div className="rounded-xl border border-line bg-surface p-5 sm:p-8 md:col-span-8">
          <h2 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
            Get in touch
          </h2>
          <p className="mt-2 text-sm text-muted">{SERVE.cvNote}</p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${SERVE.email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-teal px-4 py-2.5 text-sm font-medium text-canvas transition-colors hover:bg-teal/90"
            >
              <MailIcon className="h-4 w-4" />
              <span>{SERVE.email}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-live="polite"
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-canvas/70 px-3.5 py-2.5 font-mono text-xs text-ink transition-colors hover:border-teal/50 hover:text-teal"
            >
              {copied ? (
                <>
                  <CheckIcon className="h-4 w-4 text-teal" />
                  <span className="text-teal">Copied</span>
                </>
              ) : (
                <>
                  <CopyIcon className="h-4 w-4" />
                  <span>Copy email</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-5">
            <a
              href={SERVE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-line bg-canvas/50 px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-teal/40 hover:text-ink"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>

            <a
              href={SERVE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-line bg-canvas/50 px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-teal/40 hover:text-ink"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-line bg-surface p-5 sm:p-8 md:col-span-4">
          <div>
            <p className="font-mono text-xs tracking-wider text-teal uppercase">
              Languages
            </p>

            <ul className="mt-4 space-y-3">
              {SERVE.languages.map((lang) => (
                <li
                  key={lang.name}
                  className="flex items-center justify-between border-b border-line/70 pb-2.5 last:border-b-0 last:pb-0"
                >
                  <span className="text-sm font-medium text-ink">{lang.name}</span>
                  <span className="font-mono text-xs text-amber">{lang.level}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-6 font-mono text-[11px] text-muted">
            Alexandria, Egypt
          </p>
        </div>
      </div>

      <footer className="mt-12 flex flex-col items-start justify-between gap-2 border-t border-line pt-6 font-mono text-xs text-muted sm:flex-row sm:items-center">
        <span>Ahmed Elsayed Mohamed Salama</span>
        <span>01 RAW &rarr; 06 SERVE</span>
      </footer>
    </div>
  );
}
