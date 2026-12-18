import { PATH_ITEMS } from '../data/content';

export default function PathSection() {
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
          Experience &amp; Education
        </h2>
      </div>

      <ol className="space-y-4">
        {PATH_ITEMS.map((item, idx) => (
          <li
            key={`${item.role}-${item.organization}`}
            className="rounded-xl border border-line bg-surface p-6 transition-colors hover:border-teal/35"
          >
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
              <div>
                <h3 className="text-base font-semibold text-ink sm:text-lg">
                  {item.role}
                </h3>
                <p className="mt-0.5 text-sm text-teal">{item.organization}</p>
              </div>

              <span className="font-mono text-xs tabular-nums text-amber">
                {item.period}
              </span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-muted">
              <span className="mr-2 font-mono text-xs text-muted/60">
                {String(idx + 1).padStart(2, '0')} //
              </span>
              {item.details}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
