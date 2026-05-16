import oldHeroUniforms from "../assets/images/zodiac-hero-uniforms.png";
import { atelierMoments } from "../data/categories.js";

export default function AtelierStory() {
  return (
    <section id="atelier" className="relative overflow-hidden bg-[linear-gradient(180deg,#070809,#101214_48%,#070809)] py-20 sm:py-24">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
        <div className="relative min-h-[430px] overflow-hidden rounded-lg border border-white/10 bg-black shadow-luxe">
          <img
            src={oldHeroUniforms}
            alt="Zodiac Uniform category lineup in a dark studio"
            className="absolute inset-0 h-full w-full object-cover opacity-82 transition duration-700 hover:scale-[1.015]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,rgba(7,8,9,0.18)_48%,rgba(7,8,9,0.84)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
            <p className="text-sm font-semibold text-zodiac-mint">Zodiac Atelier</p>
            <h2 className="mt-3 max-w-xl text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Designed like fashion. Structured like production.
            </h2>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-zodiac-amber">Visual Storytelling</p>
          <h2 className="mt-3 max-w-xl text-3xl font-semibold leading-tight text-white sm:text-4xl">
            A premium front door for uniforms that carry a company's identity.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-white/[0.62]">
            The homepage positions Zodiac Uniform as a fashion-grade customization platform with the operational
            confidence buyers expect from a serious B2B production partner.
          </p>

          <div className="mt-8 space-y-4">
            {atelierMoments.map(({ label, title, body, Icon }) => (
              <article
                key={label}
                className="group grid gap-4 rounded-lg border border-white/10 bg-white/[0.04] p-5 transition duration-300 hover:border-white/[0.2] hover:bg-white/[0.055] sm:grid-cols-[52px_1fr]"
              >
                <span className="grid h-12 w-12 place-items-center rounded-full border border-white/10 bg-black/30 text-zodiac-mint">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <span>
                  <span className="text-xs font-semibold uppercase text-white/[0.42]">{label}</span>
                  <h3 className="mt-2 text-lg font-semibold text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/[0.58]">{body}</p>
                </span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
