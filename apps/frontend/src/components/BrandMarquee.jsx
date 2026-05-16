import { brandPillars } from "../data/categories.js";

export default function BrandMarquee() {
  const items = [...brandPillars, ...brandPillars];

  return (
    <section className="overflow-hidden border-y border-white/10 bg-black/[0.24] py-4">
      <div className="flex min-w-max animate-marquee gap-9">
        {items.map((item, index) => (
          <div key={`${item}-${index}`} className="flex items-center gap-9 text-sm font-medium text-white/[0.46]">
            <span>{item}</span>
            <span className="h-px w-12 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          </div>
        ))}
      </div>
    </section>
  );
}
