import Seo from "../components/Seo.jsx";
import LegalLayout from "../components/LegalLayout.jsx";

export default function Privacy() {
  return (
    <>
      <Seo
        title="Privacy Policy | Lion Gatekeeper"
        description="Lion Gatekeeper privacy policy covering no tracking, local-only data, browser privacy protection, and minimal permissions."
        path="/privacy-policy"
      />
      <LegalLayout
        title="Privacy Policy"
        description="A privacy-first policy for a productivity extension that is designed around local control and minimal data exposure."
      >
        <h2>No tracking by default</h2>
        <p>Lion Gatekeeper is designed to help users block distractions without building behavioral advertising profiles or selling personal information.</p>
        <h2>Local-only productivity data</h2>
        <p>Blocklists, focus preferences, Pomodoro settings, and session rules should remain local to the browser extension environment whenever technically possible.</p>
        <h2>No selling information</h2>
        <p>We do not sell user information. The website does not require accounts, payment details, or invasive identity data to read content or learn about the extension.</p>
        <h2>Browser privacy protection</h2>
        <p>The extension should request only the permissions necessary to block chosen websites, display focus screens, and run productivity sessions.</p>
        <h2>Contact forms</h2>
        <p>If you contact us, the information you submit is used to respond to your request. Do not submit sensitive personal data through the contact form.</p>
      </LegalLayout>
    </>
  );
}
