import { ArrowRight, Menu } from "lucide-react";

const navItems = ["Categories", "Atelier", "Platform"];

export default function Navigation() {
  return (
    <header className="fixed inset-x-0 top-0 z-30 border-b border-white/10 bg-midnight/[0.68] backdrop-blur-2xl">
      <nav className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="group flex items-center gap-3" aria-label="Zodiac Uniform home">
          <span className="grid h-11 w-11 place-items-center rounded-full border border-white/[0.15] bg-[linear-gradient(145deg,rgba(255,255,255,0.18),rgba(124,245,212,0.08))] text-sm font-semibold text-white shadow-glow transition duration-300 group-hover:border-zodiac-mint/50">
            Z
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-base font-semibold text-white">Zodiac Uniform</span>
            <span className="mt-1 text-xs text-white/[0.54]">Premium customization house</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-sm text-white/70 transition hover:text-white">
              {item}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#categories"
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.08] px-4 py-2 text-sm font-medium text-white transition hover:border-zodiac-mint/50 hover:bg-zodiac-mint/10"
          >
            Begin Project
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-white/[0.14] bg-white/[0.08] text-white md:hidden"
          aria-label="Open navigation"
        >
          <Menu size={20} aria-hidden="true" />
        </button>
      </nav>
    </header>
  );
}
