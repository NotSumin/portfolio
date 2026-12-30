import React, { createContext, useContext, useState } from "react";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(null); // null until chosen in modal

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
