import React, { useState } from "react";
import { useLanguage } from "../context/LanguageContext";

export default function ContactSection() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const placeholderEmail = "notsumminjo@gmail.com";
  const githubUrl = "https://github.com/NotSumin";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(placeholderEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="portfolio-section">
      <div className="section-card hole-bottom-right">
        <span className="hero-badge">{t("Contact", "연락처")}</span>
        <h2 className="section-title">
          {t("Please talk to me", "저랑 대화해 주세요")}
        </h2>

        <p className="contact-subtitle">
          {t(
            "Feel free to send an email or check out my work on GitHub—whether you're hiring, collaborating, or just browsing. I'm not scary, I promise.",
            "채용이나 협업 문의, 혹은 가벼운 구경까지 언제든 이메일로 연락 주시거나 GitHub에서 작업물을 둘러보세요. 무서운 사람 아니니 편하게 연락해 주세요!"
          )}
        </p>


        <div className="contact-links-grid">
          <div className="contact-item-box">
            <div>
              <span className="contact-item-label">
                {t("Email", "이메일")}
              </span>
              <a
                href={`mailto:${placeholderEmail}`}
                className="contact-item-value"
              >
                {placeholderEmail}
              </a>
            </div>
            <button
              onClick={handleCopyEmail}
              className="navbar-lang-toggle"
              type="button"
            >
              {copied ? t("Copied!", "복사됨!") : t("Copy", "복사")}
            </button>
          </div>

          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-item-box contact-item-link"
          >
            <div>
              <span className="contact-item-label">GitHub</span>
              <span className="contact-item-value">{githubUrl}</span>
            </div>
            <span className="contact-external-arrow">↗</span>
          </a>
        </div>
      </div>

      <footer className="portfolio-footer">
        <p>
          © 2026 {t("Sumin Jo", "조수민")}. All rights reserved.
        </p>
      </footer>
    </section>
  );
}
