import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import { getTechCategory } from "../data/techCategories";

const PROJECTS = [
  {
    id: "goodvibe",
    titleEn: "goodvibe",
    titleKo: "굿바이브",
    url: "https://goodvibe-frontend.vercel.app/",
    image: `${import.meta.env.BASE_URL}images/goodvibe-sample.png`,
    tech: [
      "React",
      "Vite",
      "Tailwind CSS",
      "FastAPI",
      "SQLite",
      "REST API",
      "OpenAI API",
      "Docker",
      "Vercel",
      "Render",
    ],
    dateEn: "2026.12",
    dateKo: "2026.12",
    descEn:
      "A generative AI career-coaching web application built as a team academic project to help job seekers align their resumes with target roles. Centralizes AI-driven resume and cover letter feedback, key skill extraction from job postings, and tailored interview practice into a single workflow.",
    descKo:
      "팀 학업 프로젝트로 개발한 생성형 AI 커리어 코칭 웹 애플리케이션으로, 구직자가 지원 직무에 맞춰 이력서를 효과적으로 보완할 수 있도록 돕습니다. AI 기반 이력서·자기소개서 피드백, 채용 공고 핵심 역량 분석, 맞춤형 면접 연습 기능을 하나의 워크플로우로 통합했습니다.",
    contribEn:
      "Built the job posting analysis page, resume and cover letter feedback features, and SMTP email notifications alongside UI graphic design. Managed the GitHub repository and configured all environment variables and external services for live deployment.",
    contribKo:
      "채용 공고 분석 페이지, 이력서 및 자기소개서 피드백 기능, SMTP 이메일 알림 및 UI 그래픽 디자인을 직접 구현했습니다. 또한 GitHub 저장소를 관리하고 실서비스 배포를 위한 모든 환경 변수 및 외부 서비스 연동을 설정했습니다.",
    accent: "linear-gradient(135deg, #221933 0%, #5b21b6 100%)",
  },
  {
    id: "ringring",
    titleEn: "Ring Ring",
    titleKo: "Ring Ring",
    url: "https://notsumin-ringring.streamlit.app/",
    image: `${import.meta.env.BASE_URL}images/ringring-sample.png`,
    tech: [
      "Streamlit",
      "Python",
      "Pandas",
      "LightGBM",
      "XGBoost",
      "Scikit-Learn",
      "TensorFlow",
      "Optuna",
      "Folium",
    ],
    dateEn: "2026.11",
    dateKo: "2026.11",
    descEn:
      "A Streamlit-based bike-station guidance service built as a team academic project for Seoul's public bike system (Ddareungi), designed to reduce wasted commuter trips across 60 key stations during peak rush hours (07:00–09:00 and 18:00–20:00). Forecasts availability using a custom-trained AI model powered by district-level hourly usage history and weather data.",
    descKo:
      "팀 학업 프로젝트로 개발한 서울시 공공자전거(따릉이) 대여소 안내 서비스로, 출퇴근 혼잡 시간대(07:00–09:00, 18:00–20:00) 주요 60개 대여소의 헛걸음을 줄이기 위해 기획되었습니다. 자치구별 시간대별 이용 이력과 기상 데이터를 학습한 맞춤형 AI 모델로 자전거 잔여 대수를 예측합니다.",
    contribEn:
      "Trained forecasting models using LightGBM, XGBoost, and GRU architectures. Built the hourly rental and return trend graphs with Pandas and created visual graphic design elements for the website.",
    contribKo:
      "LightGBM, XGBoost, GRU 아키텍처를 활용해 수요 예측 모델을 학습시켰습니다. Pandas로 시간대별 대여·반납 추이 그래프를 구현하고 웹사이트의 그래픽 디자인 요소를 제작했습니다.",
    accent: "linear-gradient(135deg, #5b21b6 0%, #db2777 100%)",
  },
  {
    id: "bugwu-movie",
    titleEn: "Bugwu Movie",
    titleKo: "부귀영화",
    url: "https://bugwu-movie.onrender.com/",
    image: `${import.meta.env.BASE_URL}images/bugwumovie-sample.png`,
    tech: [
      "HTML",
      "CSS",
      "Bootstrap",
      "JavaScript",
      "Python",
      "Flask",
      "SQLAlchemy",
      "REST API",
      "Docker",
      "Render",
    ],
    dateEn: "2026.09 ~ 2026.10",
    dateKo: "2026.09 ~ 2026.10",
    descEn:
      "A Flask-powered movie discovery and ticketing platform built as a team academic project for seamless browsing and checkout. Combines real-time search and rich film detail views with integrated seat booking and a simulated cinema merchandise checkout flow.",
    descKo:
      "팀 학업 프로젝트로 개발한 Flask 기반 영화 정보 및 티켓팅 플랫폼으로, 매끄러운 영화 탐색과 예매 흐름을 제공합니다. 실시간 검색과 상세 영화 정보 조회 기능에 좌석 예매 및 모의 영화관 상품 결제 프로세스를 통합했습니다.",
    contribEn:
      "Established the initial code architecture and managed the GitHub repository. Built the navigation bar, movie search page, and interactive ticket and seat selection page.",
    contribKo:
      "프로젝트 초기 코드 구조를 설계하고 GitHub 저장소를 관리했습니다. 내비게이션 바, 영화 검색 페이지, 그리고 티켓 및 좌석 선택 페이지를 직접 구현했습니다.",
    accent: "linear-gradient(135deg, #db2777 0%, #ff2a6d 100%)",
  },
  {
    id: "bookstore",
    titleEn: "OpenAPI Bookstore",
    titleKo: "OpenAPI 서점",
    url: "https://notsumin-bookstore.vercel.app/",
    image: `${import.meta.env.BASE_URL}images/bookstore-sample.png`,
    tech: ["HTML", "CSS", "JavaScript", "AJAX", "Vercel"],
    dateEn: "2026.08 ~ 2026.09",
    dateKo: "2026.08 ~ 2026.09",
    descEn:
      "A frontend UI clone and API integration demo modeled after Ridibooks, built from scratch with vanilla HTML, CSS, and JavaScript. Replicates the original site's main storefront and book detail page using live catalog data from the Kakao Book Search API.",
    descKo:
      "순수 HTML, CSS, JavaScript만으로 리디북스의 메인 스토어프론트와 도서 상세 페이지를 재현한 프론트엔드 UI 클론 및 API 연동 데모입니다. Kakao 도서 검색 API를 통해 실시간 도서 목록과 상세 정보를 동적으로 표시합니다.",
    contribEn:
      "Built 100% independently from scratch without AI assistance—developing every layer from semantic HTML, custom carousel sliders, and Kakao API integrations to deterministic sub-page rendering.",
    contribKo:
      "AI 도구의 도움 없이 시맨틱 HTML 구조 설계부터 커스텀 슬라이더, Kakao API 연동, 서브 페이지의 결정적 데이터 렌더링까지 전 과정을 단독으로 직접 구현했습니다.",
    accent: "linear-gradient(135deg, #221933 0%, #db2777 100%)",
  },
];


const SWIPE_THRESHOLD = 55;

export default function ProjectsCarousel() {
  const { t } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [activeTab, setActiveTab] = useState("overview");

  const handlePrev = () => {
    setDirection(-1);
    setActiveTab("overview");
    setCurrentIndex((prev) => (prev === 0 ? PROJECTS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setActiveTab("overview");
    setCurrentIndex((prev) => (prev === PROJECTS.length - 1 ? 0 : prev + 1));
  };

  const handleSelect = (idx) => {
    setDirection(idx > currentIndex ? 1 : -1);
    setActiveTab("overview");
    setCurrentIndex(idx);
  };

  const handleDragEnd = (_, info) => {
    const { offset, velocity } = info;
    if (offset.x < -SWIPE_THRESHOLD || velocity.x < -400) {
      handleNext();
    } else if (offset.x > SWIPE_THRESHOLD || velocity.x > 400) {
      handlePrev();
    }
  };

  const project = PROJECTS[currentIndex];

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 80 : -80,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir) => ({
      x: dir > 0 ? -80 : 80,
      opacity: 0,
    }),
  };

  return (
    <section id="projects" className="portfolio-section">
      <div className="section-card hole-center-left">
        {/* Section Header */}
        <div className="projects-header">
          <div>
            <span className="hero-badge">
              {t("Featured Work", "주요 프로젝트")}
            </span>
            <h2 className="section-title">{t("Projects", "프로젝트")}</h2>
          </div>
        </div>

        {/* Slider Row: Left Arrow | Draggable Stacked Card | Right Arrow */}
        <div className="carousel-stage">
          <button
            onClick={handlePrev}
            aria-label={t("Previous project", "이전 프로젝트")}
            className="carousel-side-btn"
          >
            ←
          </button>

          <div className="carousel-viewport">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.article
                key={project.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.22}
                onDragEnd={handleDragEnd}
                className="project-card"
              >
                {/* ROW 1: Screenshot Banner with Overlaid Title & Date */}
                <div
                  className="project-hero-banner"
                  style={{ background: project.accent }}
                >
                  {project.image && (
                    <img
                      src={project.image}
                      alt={t(project.titleEn, project.titleKo)}
                      draggable={false}
                      className="project-screenshot-img"
                    />
                  )}

                  <div className="project-banner-scrim">
                    <div className="project-banner-meta">
                      <span className="project-banner-date">
                        {t(project.dateEn, project.dateKo)}
                      </span>
                      {currentIndex === 0 && (
                        <span className="project-banner-latest">
                          {t("Latest", "최신")}
                        </span>
                      )}
                    </div>
                    <h3 className="project-banner-title">
                      {t(project.titleEn, project.titleKo)}
                    </h3>
                  </div>

                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    draggable={false}
                    className="project-banner-link-area"
                    aria-label={t(
                      `Open ${project.titleEn}`,
                      `${project.titleKo} 열기`
                    )}
                  />
                </div>

                {/* ROW 2: Toggle Tabs, Active Paragraph, Tech Pills & CTA */}
                <div className="project-body">
                  <div
                    className="project-toggle-bar"
                    role="tablist"
                    aria-label={t("Project details", "프로젝트 상세 정보")}
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTab === "overview"}
                      onClick={() => setActiveTab("overview")}
                      className={`project-toggle-btn ${
                        activeTab === "overview" ? "active" : ""
                      }`}
                    >
                      {t("Project Description", "프로젝트 소개")}
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTab === "contrib"}
                      onClick={() => setActiveTab("contrib")}
                      className={`project-toggle-btn ${
                        activeTab === "contrib" ? "active" : ""
                      }`}
                    >
                      {t("Contributions", "담당 역할 및 기여")}
                    </button>
                  </div>

                  <div className="project-tab-panel" role="tabpanel">
                    <motion.p
                      animate={{
                        opacity: activeTab === "overview" ? 1 : 0,
                        y: activeTab === "overview" ? 0 : -4,
                      }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      aria-hidden={activeTab !== "overview"}
                      className={`project-description project-tab-layer ${
                        activeTab === "overview" ? "is-active" : "is-hidden"
                      }`}
                    >
                      {t(project.descEn, project.descKo)}
                    </motion.p>

                    <motion.p
                      animate={{
                        opacity: activeTab === "contrib" ? 1 : 0,
                        y: activeTab === "contrib" ? 0 : -4,
                      }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      aria-hidden={activeTab !== "contrib"}
                      className={`project-description project-tab-layer ${
                        activeTab === "contrib" ? "is-active" : "is-hidden"
                      }`}
                    >
                      {t(project.contribEn, project.contribKo)}
                    </motion.p>
                  </div>

                  <div className="project-bottom-bar">
                    {project.tech && project.tech.length > 0 && (
                      <div className="project-tech-pills">
                        {project.tech.map((item) => (
                          <span
                            key={item}
                            className={`project-tech-pill pill-${getTechCategory(item)}`}
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    )}


                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      draggable={false}
                      className="btn-gradient project-visit-btn"
                    >
                      {t("Visit Live Site", "사이트 방문하기")} ↗
                    </a>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          <button
            onClick={handleNext}
            aria-label={t("Next project", "다음 프로젝트")}
            className="carousel-side-btn"
          >
            →
          </button>
        </div>

        {/* Bottom Pagination Dots & Mobile Arrows */}
        <div className="carousel-bottom-nav">
          <button
            onClick={handlePrev}
            aria-label={t("Previous project", "이전 프로젝트")}
            className="carousel-mobile-btn"
          >
            ←
          </button>

          <div className="carousel-dots">
            {PROJECTS.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => handleSelect(idx)}
                aria-label={t(item.titleEn, item.titleKo)}
                className={`carousel-dot ${idx === currentIndex ? "active" : ""}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            aria-label={t("Next project", "다음 프로젝트")}
            className="carousel-mobile-btn"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
