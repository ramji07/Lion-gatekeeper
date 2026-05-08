import FAQAccordion from "../components/FAQAccordion.jsx";
import PageHero from "../components/PageHero.jsx";
import Seo from "../components/Seo.jsx";
import { faqs } from "../data/content.js";

const schema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer
    }
  }))
};

export default function FAQ() {
  return (
    <>
      <Seo
        title="FAQ | Lion Gatekeeper"
        description="Answers about Lion Gatekeeper privacy, local data, website blocking, social media blocking, Pomodoro mode, and Lion Mode."
        path="/faq"
        schema={schema}
      />
      <PageHero
        eyebrow="FAQ"
        title="Questions about focus, blocking, and privacy."
        description="Everything you need to understand how Lion Gatekeeper supports disciplined productivity."
      />
      <FAQAccordion header={false} />
    </>
  );
}
