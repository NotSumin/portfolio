import React from "react";
import { useLanguage } from "../context/LanguageContext";

const SKILL_GROUPS = [
  {
    id: "frontend",
    categoryEn: "Frontend",
    categoryKo: "프론트엔드",
    items: [
      "React",
      "Vite",
      "JavaScript",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "Bootstrap",
      "Streamlit",
      "AJAX",
    ],
  },
  {
    id: "backend",
    categoryEn: "Backend & Database",
    categoryKo: "백엔드 및 데이터베이스",
    items: [
      "Python",
      "C#",
      "PHP",
      "FastAPI",
      "Flask",
      "Laravel",
      "ASP.NET",
      "SQLAlchemy",
      "MySQL",
      "SQLite",
      "REST API",
    ],
  },
  {
    id: "ai",
    categoryEn: "AI & Data Science",
    categoryKo: "AI 및 데이터 분석",
    items: [
      "OpenAI API",
      "TensorFlow",
      "LightGBM",
      "XGBoost",
      "Scikit-Learn",
      "Pandas",
      "Optuna",
    ],
  },
  {
    id: "devops",
    categoryEn: "DevOps, Tools & Design",
    categoryKo: "배포, 도구 및 디자인",
    items: ["Docker", "Vercel", "Render", "Git & GitHub", "Folium"],
  },
];

export default function SkillsSection() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="portfolio-section">
      <div className="section-card hole-center-right">
        <div className="section-header-block">
          <span className="hero-badge">{t("Tech Stack", "기술 스택")}</span>
          <h2 className="section-title">{t("Skills", "보유 기술")}</h2>
          <p className="section-subtitle">
            {t(
              "Languages, frameworks, and tools used across my web and AI projects.",
              "웹 및 AI 프로젝트 전반에서 활용한 언어, 프레임워크 및 개발 도구입니다."
            )}
          </p>
        </div>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group) => (
            <div key={group.id} className={`skill-subcard category-${group.id}`}>
              <h3 className="skill-category-title">
                <span className={`category-dot dot-${group.id}`} />
                {t(group.categoryEn, group.categoryKo)}
              </h3>
              <div className="skill-pills">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className={`skill-pill pill-${group.id}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
