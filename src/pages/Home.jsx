import Seo from "../components/Seo.jsx";
import Hero from "../components/Hero.jsx";
import FeatureGrid from "../components/FeatureGrid.jsx";
import LionMode from "../components/LionMode.jsx";
import BeforeAfter from "../components/BeforeAfter.jsx";
import ProductivityEngine from "../components/ProductivityEngine.jsx";
import Screenshots from "../components/Screenshots.jsx";
import BlogCards from "../components/BlogCards.jsx";
import FAQAccordion from "../components/FAQAccordion.jsx";
import AdSlot from "../components/AdSlot.jsx";

const schema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Lion Gatekeeper",
  applicationCategory: "ProductivityApplication",
  operatingSystem: "Chrome, Edge, Brave",
  description: "Privacy-first website blocker and focus mode productivity extension.",
  url: "https://liongatekeeper.com/"
};

export default function Home() {
  return (
    <>
      <Seo
        title="Lion Gatekeeper | Website Blocker and Focus Mode Extension"
        description="Block distracting websites, activate deep focus mode, and build disciplined productivity habits with Lion Gatekeeper."
        schema={schema}
      />
      <Hero />
      <FeatureGrid />
      <div className="container-soft relative z-10 grid gap-4 lg:grid-cols-[1fr_280px]">
        <AdSlot label="In-content ad placeholder" />
        <AdSlot label="Sidebar ad placeholder" />
      </div>
      <LionMode />
      <BeforeAfter />
      <ProductivityEngine />
      <Screenshots />
      <BlogCards limit={3} />
      <FAQAccordion />
      <div className="container-soft relative z-10 pb-16">
        <AdSlot label="Footer ad placeholder" />
      </div>
    </>
  );
}
