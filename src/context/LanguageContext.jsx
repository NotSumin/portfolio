import React, { createContext, useContext, useState, useEffect } from "react";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(null); // null until chosen in modal

  useEffect(() => {
    const base = import.meta.env.BASE_URL || "/";
    let favicon = document.getElementById("dynamic-favicon");

    if (!favicon) {
      favicon = document.createElement("link");
      favicon.id = "dynamic-favicon";
      favicon.rel = "icon";
      favicon.type = "image/svg+xml";
      document.head.appendChild(favicon);
    }

    if (lang === "ko") {
      document.title = "조수민 — 포트폴리오";
      document.documentElement.lang = "ko";
      favicon.href = `${base}favicon-ko.svg`;
    } else if (lang === "en") {
      document.title = "Sumin Jo — Portfolio";
      document.documentElement.lang = "en";
      favicon.href = `${base}favicon-en.svg`;
    } else {
      document.title = "Sumin Jo | 조수민 — Portfolio";
      document.documentElement.lang = "en";
      favicon.href = `${base}favicon-en.svg`;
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
