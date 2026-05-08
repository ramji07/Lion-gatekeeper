import Seo from "../components/Seo.jsx";
import LegalLayout from "../components/LegalLayout.jsx";

export default function Terms() {
  return (
    <>
      <Seo
        title="Terms and Conditions | Lion Gatekeeper"
        description="Usage terms for Lion Gatekeeper, including browser extension rules, limitation of liability, fair use, and intellectual property."
        path="/terms-and-conditions"
      />
      <LegalLayout
        title="Terms and Conditions"
        description="The terms that govern use of the Lion Gatekeeper website and productivity extension experience."
      >
        <h2>Usage terms</h2>
        <p>By using Lion Gatekeeper, you agree to use the website and extension for lawful productivity, focus, and personal workflow management purposes.</p>
        <h2>Browser extension rules</h2>
        <p>You are responsible for configuring blocklists, schedules, strict modes, and focus sessions according to your own needs and local laws.</p>
        <h2>Limitation of liability</h2>
        <p>Lion Gatekeeper is provided as a productivity tool. We are not liable for lost work, missed deadlines, configuration errors, browser behavior, or third-party platform changes.</p>
        <h2>Fair use policies</h2>
        <p>Do not reverse engineer, abuse, resell, or interfere with the service, website, extension distribution, or related intellectual property.</p>
        <h2>Intellectual property</h2>
        <p>The Lion Gatekeeper name, visual identity, website copy, interface concepts, and brand assets belong to their respective owners and may not be copied without permission.</p>
      </LegalLayout>
    </>
  );
}
