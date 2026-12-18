import { useState } from 'react';
import { SECTIONS } from '../data/content';
import { CloseIcon, MenuIcon } from './Icons';

export default function Navbar({ activeSection }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/85 backdrop-blur-md">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        <a
          href="#raw"
          className="flex items-center gap-2.5 font-mono text-xs tracking-wider text-ink transition-colors hover:text-teal"
        >
          <span className="h-2 w-2 rounded-full bg-teal" aria-hidden="true" />
          <span>AHMED.SALAMA</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {SECTIONS.map((section) => {
            const isActive = activeSection === section.id;
            const [num, name] = section.code.split(' ');
            return (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-mono text-xs transition-colors ${
                    isActive
                      ? 'bg-surface text-teal'
                      : 'text-muted hover:bg-surface/60 hover:text-ink'
                  }`}
                >
                  <span className={isActive ? 'text-amber' : 'text-muted/70'}>{num}</span>
                  <span>{name}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex items-center justify-center rounded-md border border-line bg-surface p-2 text-ink transition-colors hover:border-teal/50 hover:text-teal md:hidden"
        >
          {mobileOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-line bg-canvas px-4 py-3 md:hidden"
        >
          <ul className="grid grid-cols-2 gap-2">
            {SECTIONS.map((section) => {
              const isActive = activeSection === section.id;
              const [num, name] = section.code.split(' ');
              return (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    onClick={handleLinkClick}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex items-center gap-2 rounded-md border px-3 py-2 font-mono text-xs transition-colors ${
                      isActive
                        ? 'border-teal/40 bg-surface text-teal'
                        : 'border-line bg-surface/40 text-muted hover:text-ink'
                    }`}
                  >
                    <span className={isActive ? 'text-amber' : 'text-muted/70'}>{num}</span>
                    <span>{name}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
