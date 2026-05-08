import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import FloatingCta from "./components/FloatingCta.jsx";
import Particles from "./components/Particles.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";

export default function App() {
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <div className="min-h-screen overflow-x-hidden bg-ink text-white selection:bg-gold selection:text-black">
      <motion.div className="scroll-progress" style={{ scaleX }} />
      <Particles />
      <Navbar />
      <ScrollToTop />
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>
      <FloatingCta />
      <Footer />
    </div>
  );
}
