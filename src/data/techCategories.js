export const TECH_CATEGORY_MAP = {
  // Frontend (Sky Blue)
  React: "frontend",
  Vite: "frontend",
  JavaScript: "frontend",
  HTML: "frontend",
  CSS: "frontend",
  "Tailwind CSS": "frontend",
  Bootstrap: "frontend",
  Streamlit: "frontend",
  AJAX: "frontend",

  // Backend & Database (Emerald Green)
  Python: "backend",
  "C#": "backend",
  PHP: "backend",
  FastAPI: "backend",
  Flask: "backend",
  Laravel: "backend",
  "ASP.NET": "backend",
  SQLAlchemy: "backend",
  MySQL: "backend",
  SQLite: "backend",
  "REST API": "backend",

  // AI & Data Science (Electric Violet)
  "OpenAI API": "ai",
  TensorFlow: "ai",
  LightGBM: "ai",
  XGBoost: "ai",
  "Scikit-Learn": "ai",
  Pandas: "ai",
  Optuna: "ai",

  // DevOps, Tools & Design (Coral Crimson)
  Docker: "devops",
  Vercel: "devops",
  Render: "devops",
  "Git & GitHub": "devops",
  Folium: "devops",
};

export function getTechCategory(techName) {
  return TECH_CATEGORY_MAP[techName] || "frontend";
}
