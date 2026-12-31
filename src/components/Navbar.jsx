import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

export default function Navbar({ isIntroComplete }) {
  const { lang, toggleLanguage, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { id: "about", label: t("About", "소개") },
    { id: "skills", label: t("Skills", "기술 스택") },
    { id: "projects", label: t("Projects", "프로젝트") },
    { id: "contact", label: t("Contact", "연락처") },
  ];

  // Lock background scrolling while the mobile sidebar drawer is open
  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);

    // Wait briefly so body scroll unlock completes before scrolling smoothly
    setTimeout(() => {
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
        const navbarOffset = 88;
        const rect = cardEl.getBoundingClientRect();
        const targetScrollY = Math.max(
          0,
          window.scrollY + rect.top - navbarOffset
        );
        window.scrollTo({ top: targetScrollY, behavior: "smooth" });
      }

      window.history.replaceState(null, "", `#${id}`);
    }, 60);
  };

  return (
    <>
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
              onClick={() => setMenuOpen(false)}
            >
              <span className="navbar-brand-text">
                {t("Sumin Jo", "조수민")}
              </span>
            </motion.a>
          ) : (
            <div className="navbar-brand-placeholder" />
          )}

          {/* Desktop Navigation Links */}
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

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            className="navbar-hamburger-btn"
            aria-label={t("Open navigation menu", "메뉴 열기")}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            >
              <line x1="4" y1="6" x2="20" y2="6" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="18" x2="20" y2="18" />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile Right Slide-Out Sidebar & Darkened Backdrop */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Darkened Overlay Backdrop */}
            <motion.div
              key="sidebar-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="mobile-sidebar-backdrop"
              onClick={() => setMenuOpen(false)}
            />

            {/* Right Sidebar Drawer */}
            <motion.aside
              key="sidebar-drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="mobile-sidebar-drawer"
              aria-label={t("Mobile navigation", "모바일 내비게이션")}
            >
              <div className="mobile-sidebar-header">
                <span className="navbar-brand-text">
                  {t("Sumin Jo", "조수민")}
                </span>
                <button
                  type="button"
                  className="mobile-sidebar-close-btn"
                  aria-label={t("Close navigation menu", "메뉴 닫기")}
                  onClick={() => setMenuOpen(false)}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  >
                    <line x1="6" y1="6" x2="18" y2="18" />
                    <line x1="6" y1="18" x2="18" y2="6" />
                  </svg>
                </button>
              </div>

              <nav className="mobile-sidebar-nav">
                {navItems.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className="mobile-sidebar-link"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              {lang && (
                <div className="mobile-sidebar-footer">
                  <button
                    type="button"
                    onClick={() => {
                      toggleLanguage();
                      setMenuOpen(false);
                    }}
                    className="mobile-sidebar-lang-btn"
                  >
                    {lang === "en" ? "한국어" : "English"}
                  </button>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
