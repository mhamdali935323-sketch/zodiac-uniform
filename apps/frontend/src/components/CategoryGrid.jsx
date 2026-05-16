import { ArrowUpRight } from "lucide-react";
import { categories } from "../data/categories.js";

function UniformSwatch({ accent }) {
  return (
    <div className="relative h-32 w-full overflow-hidden rounded-lg border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.09),rgba(255,255,255,0.02))]">
      <div className="absolute left-1/2 top-6 h-24 w-24 -translate-x-1/2 rounded-t-[2rem] border border-white/[0.16] bg-[linear-gradient(140deg,rgba(255,255,255,0.18),rgba(255,255,255,0.035))] transition duration-500 group-hover:-translate-y-0.5" />
      <div className="absolute left-1/2 top-6 h-24 w-[2px] -translate-x-1/2 bg-white/[0.16]" />
      <div className="absolute left-1/2 top-10 h-5 w-8 -translate-x-1/2 rounded-b-full border border-white/[0.16] bg-midnight" />
      <div className="absolute bottom-0 left-0 h-1.5 w-full" style={{ backgroundColor: accent }} />
      <div className="absolute right-4 top-4 h-8 w-8 rounded-full border border-white/10" style={{ backgroundColor: accent }} />
    </div>
  );
}

export default function CategoryGrid() {
  return (
    <section id="categories" className="relative overflow-hidden bg-midnight py-20 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-zodiac-mint">Uniform Worlds</p>
            <h2 className="mt-3 text-balance text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Five uniform categories with a single refined brand language.
            </h2>
          </div>
          <p className="max-w-md text-base leading-7 text-white/[0.62]">
            From executive kitchens to clinics and field teams, Zodiac starts every project with a category built for
            color control, branding, sizing, and production accuracy.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map(({ name, editorial, description, accent, Icon }) => (
            <article
              key={name}
              className="group flex min-h-[360px] flex-col justify-between rounded-lg border border-white/10 bg-white/[0.04] p-4 transition duration-300 hover:-translate-y-1 hover:border-white/[0.2] hover:bg-white/[0.06]"
            >
              <div>
                <UniformSwatch accent={accent} />
                <div className="mt-5 flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-white/[0.12] bg-white/[0.08]">
                    <Icon size={20} style={{ color: accent }} aria-hidden="true" />
                  </span>
                  <ArrowUpRight size={20} className="text-white/[0.32] transition group-hover:text-white" aria-hidden="true" />
                </div>
                <p className="mt-5 text-sm font-semibold" style={{ color: accent }}>
                  {editorial}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-white">{name}</h3>
                <p className="mt-3 text-sm leading-6 text-white/[0.58]">{description}</p>
              </div>
              <a href="#platform" className="mt-6 text-sm font-semibold text-white/80 transition hover:text-white">
                Enter category
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
