import React from "react";
import { useLanguage } from "../context/LanguageContext";

export default function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about" className="portfolio-section">
      <div className="section-card hole-top-left">
        <span className="hero-badge">{t("Introduction", "자기소개")}</span>

        <h1 className="hero-title">
          <span className="gradient-text">{t("Sumin Jo", "조수민")}</span>
          <span className="hero-role-sub">
            {t(" — Full-Stack & AI Developer", " · 풀스택 & AI 개발자")}
          </span>
        </h1>


        <p className="hero-tagline">
          {t(
            "Global perspective, thoughtful code—crafting web experiences built for everyone.",
            "넓은 시야와 섬세한 코드로, 누구나 즐길 수 있는 웹 경험을 만듭니다."
          )}
        </p>

        <div className="about-bio-body">
          <p className="about-bio-text">
            {t(
              "After earning my degree and gaining three years of professional work experience in the Philippines, I moved to South Korea to complete my military service. Following a period of resetting and exploring different paths after discharge, I intentionally returned to my roots in software development—sharpening my full-stack and AI engineering skills under Korean educators and collaborating closely with Korean teammates.",
              "필리핀에서 대학을 졸업하고 3년간의 실무 경력을 쌓은 뒤, 병역 의무를 이행하기 위해 한국으로 돌아왔습니다. 전역 후 새로운 방향을 모색하던 시기를 거쳐 다시 소프트웨어 개발의 길로 돌아왔으며, 국내 교육 과정과 팀 프로젝트를 통해 풀스택 웹 개발 및 AI 역량을 탄탄히 다져왔습니다."
            )}
          </p>
          <p className="about-bio-text">
            {t(
              "While English is my primary language, I thrive in cross-cultural environments and love bridging communication gaps to build clean, user-centered web applications.",
              "영어가 가장 익숙한 언어이지만, 언어의 장벽을 넘어 다양한 배경의 팀원들과 원활히 소통하며 사용자 중심의 웹 서비스를 구현하는 과정에서 큰 보람을 느낍니다."
            )}
          </p>
        </div>

        <div className="hero-actions">
          <a href="#projects" className="btn-gradient">
            {t("View My Projects", "프로젝트 보러가기")} ↓
          </a>
          <a href="#contact" className="btn-outline">
            {t("Get in Touch", "연락하기")}
          </a>
        </div>
      </div>
    </section>
  );
}
