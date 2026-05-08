import Seo from "../components/Seo.jsx";
import LegalLayout from "../components/LegalLayout.jsx";

export default function Disclaimer() {
  return (
    <>
      <Seo
        title="Disclaimer | Lion Gatekeeper"
        description="Lion Gatekeeper disclaimer covering productivity results, browser company affiliation, and user responsibility."
        path="/disclaimer"
      />
      <LegalLayout
        title="Disclaimer"
        description="Important context about productivity outcomes, browser affiliation, and responsible use."
      >
        <h2>Productivity tool disclaimer</h2>
        <p>Lion Gatekeeper is a focus and website blocking tool. It is not a medical, psychological, legal, or financial service.</p>
        <h2>No browser company affiliation</h2>
        <p>Lion Gatekeeper is not affiliated with, endorsed by, or sponsored by browser companies or browser vendors unless explicitly stated by official sources.</p>
        <h2>User responsibility</h2>
        <p>You are responsible for choosing websites to block, setting schedules, and deciding how strict your focus workflow should be.</p>
        <h2>Results disclaimer</h2>
        <p>Focus and productivity results vary by person, routine, environment, and consistency. Lion Gatekeeper can support better habits, but it cannot guarantee specific outcomes.</p>
      </LegalLayout>
    </>
  );
}
