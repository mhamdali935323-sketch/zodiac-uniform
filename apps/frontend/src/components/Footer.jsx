export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black py-10">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-5 text-sm text-white/[0.54] sm:px-8 md:flex-row md:items-center md:justify-between">
        <p>Zodiac Uniform premium customization platform.</p>
        <div className="flex flex-wrap gap-4">
          <a className="transition hover:text-white" href="#categories">
            Categories
          </a>
          <a className="transition hover:text-white" href="#atelier">
            Atelier
          </a>
          <a className="transition hover:text-white" href="#platform">
            Platform
          </a>
          <a className="transition hover:text-white" href="#top">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
