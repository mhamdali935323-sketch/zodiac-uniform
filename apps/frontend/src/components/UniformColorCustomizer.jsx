import { Check, Palette, Shirt } from "lucide-react";
import { useState } from "react";

const presetColors = [
  { name: "Black", value: "#08090a", text: "text-white" },
  { name: "Dark Gray", value: "#2b2d30", text: "text-white" },
  { name: "White", value: "#f6f4ef", text: "text-zodiac-ink" },
  { name: "Off White", value: "#e8dfcf", text: "text-zodiac-ink" },
  { name: "Blue", value: "#1f64c8", text: "text-white" },
  { name: "Red", value: "#b51f2b", text: "text-white" },
  { name: "Beige", value: "#b99b72", text: "text-zodiac-ink" },
  { name: "Olive", value: "#55633d", text: "text-white" },
  { name: "Green", value: "#247245", text: "text-white" },
  { name: "Dark Blue", value: "#111f3f", text: "text-white" },
  { name: "Sky Blue", value: "#7db7dc", text: "text-zodiac-ink" },
  { name: "Orange", value: "#d66a22", text: "text-white" },
  { name: "Yellow", value: "#e2bc3f", text: "text-zodiac-ink" },
  { name: "Dark Yellow", value: "#a87916", text: "text-white" },
  { name: "Dark Red", value: "#68161b", text: "text-white" },
  { name: "Brown", value: "#5b3a27", text: "text-white" },
];

function JacketMockup() {
  return (
    <div className="fabric-mockup fabric-mockup-large" aria-hidden="true">
      <div className="fabric-sleeve fabric-sleeve-left" />
      <div className="fabric-sleeve fabric-sleeve-right" />
      <div className="fabric-body">
        <div className="fabric-collar fabric-collar-left" />
        <div className="fabric-collar fabric-collar-right" />
        <div className="fabric-placket" />
        <div className="fabric-pocket" />
        <div className="fabric-button fabric-button-one" />
        <div className="fabric-button fabric-button-two" />
        <div className="fabric-button fabric-button-three" />
      </div>
    </div>
  );
}

function CompactMockup({ type }) {
  return (
    <div className={`fabric-compact fabric-compact-${type}`} aria-hidden="true">
      <div className="fabric-compact-sleeve fabric-compact-left" />
      <div className="fabric-compact-sleeve fabric-compact-right" />
      <div className="fabric-compact-body">
        <div className="fabric-compact-neck" />
        {type === "polo" ? <div className="fabric-compact-placket" /> : null}
      </div>
    </div>
  );
}

export default function UniformColorCustomizer() {
  const [selectedColor, setSelectedColor] = useState(presetColors[0]);

  return (
    <section id="color-studio" className="border-y border-white/10 bg-[linear-gradient(180deg,#070809,#0d0f10)] py-20 sm:py-24">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.05] px-4 py-2 text-sm text-white/[0.7]">
            <Palette size={16} aria-hidden="true" />
            Preset color studio
          </div>
          <h2 className="max-w-xl text-balance text-3xl font-semibold leading-tight text-white sm:text-4xl">
            Change uniform colors live with a restrained production palette.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-white/[0.62]">
            Select from Zodiac&apos;s approved preset colors only. The mockups update immediately with layered fabric
            shading, seams, and subtle texture so each color feels closer to real material.
          </p>

          <div className="mt-8">
            <div className="flex items-center gap-3">
              <span
                className="h-10 w-10 rounded-full border border-white/[0.15]"
                style={{ backgroundColor: selectedColor.value }}
                aria-hidden="true"
              />
              <div>
                <p className="text-sm text-white/[0.52]">Selected color</p>
                <p className="text-lg font-semibold text-white">{selectedColor.name}</p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-4 gap-3 sm:grid-cols-8 lg:max-w-xl">
              {presetColors.map((color) => {
                const isSelected = color.name === selectedColor.name;

                return (
                  <button
                    key={color.name}
                    type="button"
                    className={`group relative flex aspect-square items-center justify-center rounded-full border transition duration-300 ${
                      isSelected
                        ? "border-white bg-white/[0.1]"
                        : "border-white/[0.12] bg-white/[0.035] hover:border-white/30"
                    }`}
                    aria-label={`Select ${color.name}`}
                    aria-pressed={isSelected}
                    onClick={() => setSelectedColor(color)}
                    title={color.name}
                  >
                    <span
                      className="h-9 w-9 rounded-full border border-black/20 shadow-[inset_0_1px_3px_rgba(255,255,255,0.35),inset_0_-6px_10px_rgba(0,0,0,0.18)] transition duration-300 group-hover:scale-105"
                      style={{ backgroundColor: color.value }}
                    />
                    {isSelected ? (
                      <span className={`absolute grid h-6 w-6 place-items-center rounded-full bg-black/[0.35] ${color.text}`}>
                        <Check size={14} aria-hidden="true" />
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-white/10 bg-white/[0.035] p-4 sm:p-6">
          <div
            className="fabric-preview"
            style={{ "--uniform-color": selectedColor.value }}
            aria-label={`Live uniform mockups shown in ${selectedColor.name}`}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-black/30 text-zodiac-mint">
                  <Shirt size={18} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">Live fabric preview</p>
                  <p className="text-xs text-white/[0.5]">Chef jacket, scrub top, and polo mockups</p>
                </div>
              </div>
              <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/[0.56]">Preset only</span>
            </div>

            <div className="grid gap-6 pt-6 md:grid-cols-[1.1fr_0.9fr] md:items-center">
              <div className="flex min-h-[360px] items-center justify-center rounded-lg border border-white/10 bg-black/20">
                <JacketMockup />
              </div>
              <div className="grid gap-4">
                <div className="flex min-h-[170px] items-center justify-center rounded-lg border border-white/10 bg-black/[0.18]">
                  <CompactMockup type="scrub" />
                </div>
                <div className="flex min-h-[170px] items-center justify-center rounded-lg border border-white/10 bg-black/[0.18]">
                  <CompactMockup type="polo" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
