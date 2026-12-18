import { PROFILE } from '../data/content';

export default function ProfileSection() {
  return (
    <div className="grid gap-5 md:grid-cols-12 md:gap-6">
      <div className="rounded-xl border border-line bg-surface p-5 sm:p-8 md:col-span-8">
        <h2 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
          From raw data to structured insight
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted">
          {PROFILE.summary}
        </p>
      </div>

      <div className="flex flex-col justify-between rounded-xl border border-line bg-surface p-5 sm:p-8 md:col-span-4">
        <div>
          <p className="font-mono text-xs tracking-wider text-teal uppercase">
            Academic Foundation
          </p>
          <p className="mt-3 text-base font-medium text-ink">
            {PROFILE.education.degree}
          </p>
          <p className="mt-1 text-sm text-muted">
            {PROFILE.education.institution}
          </p>
        </div>

        <div className="mt-6 flex items-baseline justify-between border-t border-line pt-4">
          <span className="font-mono text-xs text-muted uppercase">CGPA</span>
          <span className="font-mono text-2xl font-semibold tabular-nums text-amber">
            {PROFILE.education.cgpa}
          </span>
        </div>
      </div>
    </div>
  );
}
