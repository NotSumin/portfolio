import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LanguageProvider, useLanguage } from "../context/LanguageContext";
import LanguageModal from "./LanguageModal";
import AnimatedIntro from "./AnimatedIntro";
import Navbar from "./Navbar";
import ScrollBackground from "./ScrollBackground";

function PortfolioShellInner({ children }) {
  const { setLang } = useLanguage();
  const [stage, setStage] = useState("lang"); // "lang" | "intro" | "ready"
  const mainRef = useRef(null);

  const handleLanguageChoice = (selectedLang) => {
    setLang(selectedLang);
    setStage("intro");
  };

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    const basePath = import.meta.env.BASE_URL || "/";
    const normalizedBase = basePath.endsWith("/") ? basePath : `${basePath}/`;
    const currentPath = window.location.pathname.endsWith("/")
      ? window.location.pathname
      : `${window.location.pathname}/`;

    if (
      currentPath !== normalizedBase ||
      window.location.hash ||
      window.location.search
    ) {
      window.history.replaceState(null, "", normalizedBase);
    }

    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const isLocked = stage !== "ready";
    document.body.style.overflow = isLocked ? "hidden" : "";
    document.documentElement.style.overflow = isLocked ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [stage]);

  useEffect(() => {
    if (stage !== "intro") return;
    const timer = setTimeout(() => setStage("ready"), 2100);
    return () => clearTimeout(timer);
  }, [stage]);

  const isReady = stage === "ready";

  useEffect(() => {
    if (stage !== "ready") return;
    const syncTimer = setTimeout(() => {
      window.dispatchEvent(new Event("resize"));
    }, 750);
    return () => clearTimeout(syncTimer);
  }, [stage]);

  return (
    <div id="top" className="portfolio-shell">
      <AnimatePresence>
        {stage === "lang" && <LanguageModal onSelect={handleLanguageChoice} />}
      </AnimatePresence>

      <AnimatePresence>
        {stage === "intro" && (
          <motion.div
            key="intro-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.45, ease: "easeInOut" } }}
            className="intro-overlay"
          >
            <motion.div layoutId="portfolio-brand-mark">
              <AnimatedIntro />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Navbar isIntroComplete={isReady} />

      <motion.main
        ref={mainRef}
        initial={{ opacity: 0, y: 16 }}
        animate={{
          opacity: isReady ? 1 : 0,
          y: isReady ? 0 : 16,
        }}
        transition={{ duration: 0.55, delay: 0.15 }}
        className="portfolio-main"
      >
        <ScrollBackground containerRef={mainRef} />
        <div className="portfolio-sections-stack">{children}</div>
      </motion.main>
    </div>
  );
}

export default function PortfolioShell({ children }) {
  return (
    <LanguageProvider>
      <PortfolioShellInner>{children}</PortfolioShellInner>
    </LanguageProvider>
  );
}
