import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

export default function Navbar({ isIntroComplete }) {
  const { lang, toggleLanguage, t } = useLanguage();

  const navItems = [
    { id: "about", label: t("About", "소개") },
    { id: "skills", label: t("Skills", "기술 스택") },
    { id: "projects", label: t("Projects", "프로젝트") },
    { id: "contact", label: t("Contact", "연락처") },
  ];

  const handleNavClick = (e, id) => {
    e.preventDefault();
    const sectionEl = document.getElementById(id);
    const cardEl = sectionEl?.querySelector(".section-card") || sectionEl;
    if (!cardEl) return;

    if (id === "about") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (id === "contact") {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      window.scrollTo({ top: Math.max(0, maxScroll), behavior: "smooth" });
    } else {
      // Align top of Skills / Projects card cleanly beneath the sticky navbar
      const navbarOffset = 88;
      const rect = cardEl.getBoundingClientRect();
      const targetScrollY = Math.max(0, window.scrollY + rect.top - navbarOffset);
      window.scrollTo({ top: targetScrollY, behavior: "smooth" });
    }

    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <header
      className="portfolio-navbar"
      style={{ visibility: isIntroComplete ? "visible" : "hidden" }}
    >
      <div className="navbar-inner">
        {isIntroComplete ? (
          <motion.a
            href="#top"
            layoutId="portfolio-brand-mark"
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            className="navbar-brand"
          >
            <span className="navbar-brand-text">
              {t("Sumin Jo", "조수민")}
            </span>
          </motion.a>
        ) : (
          <div className="navbar-brand-placeholder" />
        )}

        <nav className="navbar-links">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              className="navbar-link"
            >
              {item.label}
            </a>
          ))}

          {lang && (
            <button onClick={toggleLanguage} className="navbar-lang-toggle">
              {lang === "en" ? "한국어" : "English"}
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
