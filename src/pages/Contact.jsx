import { Mail, MessageSquare, Send } from "lucide-react";
import { useState } from "react";
import PageHero from "../components/PageHero.jsx";
import Seo from "../components/Seo.jsx";

export default function Contact() {
  const [state, setState] = useState({ status: "idle", message: "" });

  function handleSubmit(event) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const message = String(form.get("message") || "").trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !validEmail || message.length < 10) {
      setState({ status: "error", message: "Please enter your name, a valid email, and a message of at least 10 characters." });
      return;
    }

    setState({ status: "success", message: "Thanks. Sending your message through the configured FormSubmit endpoint." });
    window.setTimeout(() => formElement.submit(), 650);
  }

  return (
    <>
      <Seo
        title="Contact | Lion Gatekeeper"
        description="Contact Lion Gatekeeper for product questions, privacy questions, extension support, or partnership inquiries."
        path="/contact"
      />
      <PageHero
        eyebrow="Contact"
        title="Reach the Lion Gatekeeper team."
        description="Send questions about productivity workflows, extension support, privacy, or website blocking."
      />
      <section className="relative z-10 pb-20">
        <div className="container-soft grid gap-6 lg:grid-cols-[.85fr_1.15fr]">
          <div className="glass rounded-lg p-6">
            <Mail className="h-10 w-10 text-gold" />
            <h2 className="mt-5 text-2xl font-black text-white">Contact details</h2>
            <p className="mt-4 leading-8 text-white/60">
              Use the form for support, product questions, policy questions, or extension availability. No account or backend is required on this website.
            </p>
            <a className="mt-6 inline-flex font-bold text-gold" href="mailto:hello@liongatekeeper.com">
              hello@liongatekeeper.com
            </a>
          </div>
          <form
            action="https://formsubmit.co/hello@liongatekeeper.com"
            method="POST"
            data-provider="FormSubmit"
            onSubmit={handleSubmit}
            className="glass gradient-border rounded-lg p-6"
          >
            <input type="hidden" name="_subject" value="Lion Gatekeeper contact form" />
            <input type="hidden" name="_next" value="https://liongatekeeper.com/contact" />
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name" name="name" autoComplete="name" />
              <Field label="Email" name="email" type="email" autoComplete="email" />
            </div>
            <label className="mt-4 block">
              <span className="text-sm font-bold text-white/75">Message</span>
              <textarea
                name="message"
                rows="7"
                required
                minLength="10"
                className="mt-2 w-full rounded-lg border border-white/10 bg-black/50 px-4 py-3 text-white outline-none transition focus:border-gold/70"
                placeholder="Tell us how we can help."
              />
            </label>
            {state.message && (
              <p className={`mt-4 rounded-lg px-4 py-3 text-sm ${state.status === "error" ? "bg-red-500/10 text-red-200" : "bg-teal-400/10 text-teal-200"}`}>
                {state.message}
              </p>
            )}
            <button type="submit" className="btn-primary mt-5">
              <Send className="h-5 w-5" />
              Send Message
            </button>
          </form>
        </div>
      </section>
    </>
  );
}

function Field({ label, name, type = "text", autoComplete }) {
  return (
    <label className="block">
      <span className="text-sm font-bold text-white/75">{label}</span>
      <input
        name={name}
        type={type}
        required
        autoComplete={autoComplete}
        className="mt-2 w-full rounded-lg border border-white/10 bg-black/50 px-4 py-3 text-white outline-none transition focus:border-gold/70"
      />
    </label>
  );
}
