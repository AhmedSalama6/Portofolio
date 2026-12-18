import { SKILL_GROUPS } from '../data/content';

export default function SkillsSection() {
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
          Technical Stack
        </h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((group, index) => (
          <div
            key={group.category}
            className={`rounded-xl border border-line bg-surface p-5 ${
              index === 1 ? 'sm:col-span-2 lg:col-span-2' : ''
            }`}
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-mono text-xs tracking-wider text-teal uppercase">
                {group.category}
              </h3>
              <span className="font-mono text-xs tabular-nums text-amber">
                0{index + 1}
              </span>
            </div>

            <ul className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <li
                  key={skill}
                  className="rounded-md border border-line bg-canvas/70 px-2.5 py-1 font-mono text-xs text-ink/90"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
