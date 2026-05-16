import { ArrowRight, BadgeCheck, CheckCircle2, Sparkles } from "lucide-react";
import premiumUniforms from "../assets/images/zodiac-premium-uniform-mockups.png";
import { homepageStats } from "../data/categories.js";

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[88vh] items-end overflow-hidden pt-28">
      <img
        src={premiumUniforms}
        alt="Premium customizable Zodiac Uniform mockups in a dark studio"
        className="absolute inset-0 h-full w-full object-cover opacity-95"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,8,9,0.94)_0%,rgba(7,8,9,0.78)_42%,rgba(7,8,9,0.28)_75%,rgba(7,8,9,0.62)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-midnight via-midnight/60 to-transparent" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-10 px-5 pb-12 sm:px-8 lg:grid-cols-[minmax(0,0.88fr)_minmax(280px,0.42fr)] lg:items-end">
        <div className="max-w-3xl animate-fade-up">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-black/[0.24] px-4 py-2 text-sm text-white/[0.72] backdrop-blur">
            <Sparkles size={16} aria-hidden="true" />
            Premium uniform customization house
          </div>
          <h1 className="max-w-3xl text-balance text-4xl font-semibold leading-[1.06] text-white sm:text-5xl">
            Modern uniforms with a luxury design standard.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-white/[0.68] sm:text-lg">
            Zodiac Uniform brings refined customization to chef coats, scrubs, polos, aprons, and safety uniforms, with
            a calm digital experience built for confident production decisions.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#categories"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-platinum px-6 py-3 text-sm font-semibold text-zodiac-ink shadow-[0_14px_34px_rgba(244,239,231,0.12)] transition duration-300 hover:bg-white"
            >
              Explore Uniforms
              <ArrowRight size={17} className="transition group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <a
              href="#platform"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/[0.14] bg-black/[0.24] px-6 py-3 text-sm font-semibold text-white backdrop-blur transition duration-300 hover:border-white/30 hover:bg-white/[0.08]"
            >
              <BadgeCheck size={17} aria-hidden="true" />
              View Standards
            </a>
          </div>

          <div className="mt-10 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
            {homepageStats.map((stat) => (
              <div key={stat.label} className="border-l border-white/[0.14] pl-4">
                <p className="text-2xl font-semibold text-white">{stat.value}</p>
                <p className="mt-1 text-sm text-white/[0.54]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="hidden animate-fade-up rounded-lg border border-white/[0.12] bg-black/[0.24] p-5 backdrop-blur-xl lg:block [animation-delay:160ms]">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <p className="text-sm font-medium text-white">Studio Standard</p>
            <span className="rounded-full bg-white/[0.08] px-3 py-1 text-xs font-medium text-white/[0.68]">Refined</span>
          </div>
          <div className="space-y-4 pt-5">
            {["Balanced category entry", "Realistic apparel preview", "Controlled production path"].map((item) => (
              <div key={item} className="flex items-center gap-3 text-sm text-white/[0.74]">
                <CheckCircle2 size={18} className="text-zodiac-mint" aria-hidden="true" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
