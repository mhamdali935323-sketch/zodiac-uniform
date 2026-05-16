import AtelierStory from "./components/AtelierStory.jsx";
import BrandMarquee from "./components/BrandMarquee.jsx";
import CategoryGrid from "./components/CategoryGrid.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./components/Hero.jsx";
import InvestorCTA from "./components/InvestorCTA.jsx";
import Navigation from "./components/Navigation.jsx";
import PlatformPreview from "./components/PlatformPreview.jsx";
import UniformColorCustomizer from "./components/UniformColorCustomizer.jsx";

export default function App() {
  return (
    <div className="min-h-screen bg-midnight text-platinum">
      <Navigation />
      <main>
        <Hero />
        <BrandMarquee />
        <UniformColorCustomizer />
        <CategoryGrid />
        <AtelierStory />
        <PlatformPreview />
        <InvestorCTA />
      </main>
      <Footer />
    </div>
  );
}
