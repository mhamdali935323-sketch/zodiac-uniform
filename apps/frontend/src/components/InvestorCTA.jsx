import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";

export default function InvestorCTA() {
  return (
    <section className="relative overflow-hidden bg-midnight py-20 sm:py-24">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/[0.15] bg-black/30 px-4 py-2 text-sm text-white/[0.74] backdrop-blur">
            <Sparkles size={16} aria-hidden="true" />
            Investor-ready platform foundation
          </div>
          <h2 className="text-balance text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
            A refined uniform order experience for serious teams.
          </h2>
        </div>
        <div>
          <p className="text-base leading-7 text-white/[0.66] sm:text-lg">
            Zodiac Uniform is now framed as a premium commerce and production system, ready to grow into customization,
            pricing, admin approvals, and protected production packages.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#categories"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-platinum px-6 py-3 text-sm font-semibold text-zodiac-ink transition hover:bg-white"
            >
              Start a Uniform Line
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a
              href="#platform"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/[0.15] bg-black/[0.24] px-6 py-3 text-sm font-semibold text-white transition hover:border-zodiac-mint/[0.45] hover:bg-black/[0.36]"
            >
              <ShieldCheck size={17} aria-hidden="true" />
              View Production Flow
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
