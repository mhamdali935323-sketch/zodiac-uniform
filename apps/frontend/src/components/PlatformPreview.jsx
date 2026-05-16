import { LockKeyhole, PackageCheck, Ruler, WalletCards } from "lucide-react";
import { platformSignals } from "../data/categories.js";

const standardCards = [
  {
    label: "Artwork",
    title: "Logo Placement",
    body: "Drag-ready visual zones for chest, sleeve, apron, and safety placements.",
    Icon: Ruler,
  },
  {
    label: "Estimate",
    title: "Live Pricing",
    body: "A future pricing layer that reacts to quantity, decoration, fabric, and premium options.",
    Icon: WalletCards,
  },
  {
    label: "Approval",
    title: "Order Review",
    body: "Admin approvals, status changes, and quote exports belong to a controlled command center.",
    Icon: PackageCheck,
  },
  {
    label: "Handoff",
    title: "Production Gate",
    body: "Embroidery, print, mockup, and specification files remain gated until release conditions are met.",
    Icon: LockKeyhole,
  },
];

export default function PlatformPreview() {
  return (
    <section id="platform" className="relative overflow-hidden border-y border-white/10 bg-carbon py-20 sm:py-24">
      <div className="relative mx-auto grid w-full max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.86fr_1.14fr] lg:items-center">
        <div>
          <p className="text-sm font-semibold text-zodiac-amber">Production Standards</p>
          <h2 className="mt-3 text-balance text-3xl font-semibold leading-tight text-white sm:text-4xl">
            A calm operating layer for premium uniform production.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-white/[0.62]">
            Zodiac Uniform treats each design as a controlled order path: refined enough for buyers, detailed enough for
            embroidery, print, and fulfillment teams.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {platformSignals.map(({ title, body, Icon }) => (
              <div
                key={title}
                className="rounded-lg border border-white/10 bg-white/[0.045] p-5 transition duration-300 hover:border-white/[0.2]"
              >
                <Icon size={21} className="text-zodiac-mint" aria-hidden="true" />
                <h3 className="mt-4 text-base font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/[0.56]">{body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {standardCards.map(({ label, title, body, Icon }, index) => (
            <div
              key={label}
              className="group min-h-[210px] rounded-lg border border-white/10 bg-[linear-gradient(145deg,rgba(255,255,255,0.08),rgba(255,255,255,0.026))] p-5 transition duration-300 hover:-translate-y-1 hover:border-white/[0.2]"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm text-white/[0.54]">{label}</span>
                <span className="grid h-10 w-10 place-items-center rounded-full bg-white/[0.08] text-white transition duration-300 group-hover:bg-zodiac-mint/[0.15] group-hover:text-zodiac-mint">
                  <Icon size={18} aria-hidden="true" />
                </span>
              </div>
              <h3 className="mt-7 text-xl font-semibold text-white">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/[0.58]">{body}</p>
              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-zodiac-mint" style={{ width: `${20 + index * 18}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
