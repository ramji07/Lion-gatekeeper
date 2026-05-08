import { useEffect, useState } from "react";
import { CheckCircle2, Chrome, Compass, Copy, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import PageHero from "../components/PageHero.jsx";
import Seo from "../components/Seo.jsx";
import AdSlot from "../components/AdSlot.jsx";

const browsers = [
  ["Chrome support", Chrome],
  ["Edge support", Compass],
  ["Brave support", ShieldCheck]
];

const steps = [
  "Copy the extensions page URL, paste it into the address bar, and enable Developer mode.",
  "Choose Load unpacked and select the extension folder.",
  "Pin Lion Gatekeeper for quick access.",
  "Create your first blocklist and launch a focus session."
];

function getExtensionsUrl() {
  if (typeof navigator === "undefined") {
    return "chrome://extensions";
  }

  return /Edg\//.test(navigator.userAgent) ? "edge://extensions" : "chrome://extensions";
}

function copyText(text) {
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(text);
  }

  const textArea = document.createElement("textarea");
  textArea.value = text;
  textArea.setAttribute("readonly", "");
  textArea.style.position = "fixed";
  textArea.style.opacity = "0";
  document.body.appendChild(textArea);
  textArea.select();
  document.execCommand("copy");
  document.body.removeChild(textArea);
  return Promise.resolve();
}

export default function Download() {
  const [extensionsUrl, setExtensionsUrl] = useState(getExtensionsUrl);
  const [copyStatus, setCopyStatus] = useState("idle");

  useEffect(() => {
    let active = true;

    navigator.brave?.isBrave?.().then((isBrave) => {
      if (active && isBrave) {
        setExtensionsUrl("brave://extensions");
      }
    });

    return () => {
      active = false;
    };
  }, []);

  async function handleCopyExtensionsUrl() {
    try {
      await copyText(extensionsUrl);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
  }

  return (
    <>
      <Seo
        title="Download Extension | Lion Gatekeeper"
        description="Install Lion Gatekeeper for Chrome, Edge, and Brave compatible browsers. Learn setup steps and extension features."
        path="/download-extension"
      />
      <PageHero
        eyebrow="Download Extension"
        title="Install the focus guard for your browser."
        description="Set up website blocking, Pomodoro focus sessions, Lion Mode, and scheduled discipline workflows in compatible Chromium browsers."
      />
      <section className="relative z-10 pb-20">
        <div className="container-soft grid gap-6 lg:grid-cols-[1.05fr_.95fr]">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass gradient-border rounded-lg p-6"
          >
            <h2 className="text-3xl font-black text-white">Install instructions</h2>
            <ol className="mt-6 space-y-4">
              {steps.map((step, index) => (
                <li key={step} className="flex gap-4 rounded-lg bg-white/5 p-4">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold text-sm font-black text-black">{index + 1}</span>
                  <span className="text-white/70">{step}</span>
                </li>
              ))}
            </ol>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={handleCopyExtensionsUrl} className="btn-primary">
                <Copy className="h-5 w-5" />
                Copy Extensions URL
              </button>
              <Link to="/features" className="btn-secondary">View Features</Link>
            </div>
            <div className="mt-4 rounded-lg border border-white/10 bg-black/40 px-4 py-3 text-sm text-white/65">
              <code className="font-bold text-gold">{extensionsUrl}</code>
              {copyStatus === "copied" && <span className="ml-3 text-teal-300">Copied</span>}
              {copyStatus === "failed" && <span className="ml-3 text-ember">Copy failed</span>}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="glass rounded-lg p-6"
          >
            <h2 className="text-3xl font-black text-white">Compatibility</h2>
            <div className="mt-6 grid gap-3">
              {browsers.map(([label, Icon]) => (
                <div key={label} className="flex items-center gap-3 rounded-lg border border-white/10 bg-black/40 p-4">
                  <Icon className="h-6 w-6 text-gold" />
                  <span className="font-bold text-white/80">{label}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-lg border border-gold/20 bg-black/50 p-5">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-6 w-6 text-teal-300" />
                <h3 className="font-black text-white">Feature overview</h3>
              </div>
              <p className="mt-3 leading-7 text-white/60">
                Website blocker, social media blocker, Lion Mode warnings, Pomodoro timer, scheduled focus sessions, strict mode, and privacy-first local settings.
              </p>
            </div>
          </motion.div>
        </div>
        <div className="container-soft mt-6">
          <AdSlot label="Download page ad placeholder" />
        </div>
      </section>
    </>
  );
}
