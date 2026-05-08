import FeatureGrid from "../components/FeatureGrid.jsx";
import LionMode from "../components/LionMode.jsx";
import ProductivityEngine from "../components/ProductivityEngine.jsx";
import Screenshots from "../components/Screenshots.jsx";
import PageHero from "../components/PageHero.jsx";
import Seo from "../components/Seo.jsx";

export default function Features() {
  return (
    <>
      <Seo
        title="Features | Lion Gatekeeper Website Blocker"
        description="Explore Lion Gatekeeper features for website blocking, social media blocking, Pomodoro sessions, deep work mode, and scheduled focus."
        path="/features"
      />
      <PageHero
        eyebrow="Features"
        title="A disciplined blocker for serious focus."
        description="Use site blocking, Lion Mode, Pomodoro cycles, scheduled sessions, and analytics to build a distraction-free workflow."
      />
      <FeatureGrid header={false} />
      <LionMode />
      <ProductivityEngine />
      <Screenshots />
    </>
  );
}
