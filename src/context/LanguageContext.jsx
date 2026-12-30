import React, { createContext, useContext, useState, useEffect } from "react";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(null); // null until chosen in modal

  useEffect(() => {
    if (lang === "ko") {
      document.title = "조수민 — 포트폴리오";
      document.documentElement.lang = "ko";
    } else if (lang === "en") {
      document.title = "Sumin Jo — Portfolio";
      document.documentElement.lang = "en";
    } else {
      document.title = "Sumin Jo | 조수민 — Portfolio";
      document.documentElement.lang = "en";
    }
  }, [lang]);

  const toggleLanguage = () => {
    setLang((prev) => (prev === "en" ? "ko" : "en"));
  };

  // Helper for inline bilingual text: t("Projects", "프로젝트")
  const t = (enText, koText) => (lang === "ko" ? koText : enText);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside a LanguageProvider");
  return ctx;
}
