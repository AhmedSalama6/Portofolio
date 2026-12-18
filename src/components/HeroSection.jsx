import { useState } from 'react';
import { HERO } from '../data/content';
import CvModal from './CvModal';
import {
  ArrowDownIcon,
  DownloadIcon,
  EyeIcon,
  GitHubIcon,
  LinkedInIcon,
} from './Icons';

export default function HeroSection() {
  const [cvOpen, setCvOpen] = useState(false);

  return (
    <>
      <div className="grid items-center gap-8 md:grid-cols-12 md:gap-10 lg:gap-12">
        <div className="order-2 md:order-1 md:col-span-8">
          <p className="mb-3 font-mono text-xs tracking-wider text-teal uppercase">
            {HERO.location}
          </p>

          <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl lg:leading-[1.12]">
            {HERO.name}
          </h1>

          <p className="mt-3 font-mono text-sm text-amber sm:text-base">
            {HERO.role}
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {HERO.tagline}
          </p>

          <div className="mt-8 flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-lg bg-teal px-4 py-2.5 text-sm font-medium text-canvas transition-colors hover:bg-teal/90"
              >
                <span>View work</span>
                <ArrowDownIcon className="h-4 w-4" />
              </a>

              <a
                href={HERO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-transparent px-3.5 py-2.5 text-sm font-medium text-muted transition-colors hover:border-line hover:bg-surface hover:text-ink"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>

              <a
                href={HERO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-transparent px-3.5 py-2.5 text-sm font-medium text-muted transition-colors hover:border-line hover:bg-surface hover:text-ink"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setCvOpen(true)}
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-teal/50 hover:text-teal"
              >
                <EyeIcon className="h-4 w-4" />
                <span>Show CV</span>
              </button>

              <a
                href={HERO.cvUrl}
                download="Ahmed-Elsayed-Salama-CV.pdf"
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-teal/50 hover:text-teal"
              >
                <DownloadIcon className="h-4 w-4" />
                <span>Download CV</span>
              </a>
            </div>
          </div>
        </div>

        {/* Rounded arch portrait: greyscale to colour on hover */}
        <div className="order-1 flex justify-center md:order-2 md:col-span-4 md:justify-end">
          <figure className="group relative w-44 sm:w-52 md:w-full md:max-w-[270px]">
            <div className="overflow-hidden rounded-t-full rounded-b-2xl border border-line bg-surface p-1.5 transition-colors duration-300 group-hover:border-teal/50">
              <div className="aspect-[4/5] overflow-hidden rounded-t-full rounded-b-xl bg-canvas">
                <img
                  src={HERO.photo}
                  alt={HERO.photoAlt}
                  width={540}
                  height={675}
                  loading="eager"
                  className="h-full w-full object-cover object-top transition-all duration-500 ease-out lg:grayscale lg:group-hover:grayscale-0 lg:group-focus-within:grayscale-0"
                />
              </div>
            </div>
            <figcaption className="mt-2.5 text-center font-mono text-[11px] tracking-wider text-muted">
              raw_data &rarr; ordered_insight
            </figcaption>
          </figure>
        </div>
      </div>

      <CvModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </>
  );
}
