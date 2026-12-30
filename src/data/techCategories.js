export const TECH_CATEGORY_MAP = {
  // Frontend (Violet)
  React: "frontend",
  Vite: "frontend",
  JavaScript: "frontend",
  HTML: "frontend",
  CSS: "frontend",
  "Tailwind CSS": "frontend",
  Bootstrap: "frontend",
  Streamlit: "frontend",
  AJAX: "frontend",

  // Backend & Database (Midnight Plum)
  Python: "backend",
  FastAPI: "backend",
  Flask: "backend",
  SQLAlchemy: "backend",
  SQLite: "backend",
  "REST API": "backend",

  // AI & Data Science (Magenta)
  "OpenAI API": "ai",
  TensorFlow: "ai",
  LightGBM: "ai",
  XGBoost: "ai",
  "scikit-learn": "ai",
  Pandas: "ai",
  Optuna: "ai",

  // DevOps, Tools & Design (Coral-Crimson)
  Docker: "devops",
  Render: "devops",
  "Git & GitHub": "devops",
  Figma: "devops",
  Folium: "devops",
};

export function getTechCategory(techName) {
  return TECH_CATEGORY_MAP[techName] || "frontend";
}
