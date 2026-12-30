export const navItems = [
  { id: 'about', index: '01', label: 'About' },
  { id: 'skills', index: '02', label: 'Skills' },
  { id: 'projects', index: '03', label: 'Projects' },
  { id: 'vision', index: '04', label: 'Vision' },
  { id: 'contact', index: '05', label: 'Contact' },
]

export const strengths = [
  {
    index: '01',
    eyebrow: '세무회계학 전공',
    title: '인과관계를 파악하는 힘',
    description:
      '숫자와 정보의 흐름을 따라가며 문제의 원인과 결과를 구조적으로 바라봅니다.',
  },
  {
    index: '02',
    eyebrow: '홀 매니저 경험',
    title: '사용자의 필요를 읽는 힘',
    description:
      '고객의 요구를 관찰하고 서비스에 반영하며 더 나은 경험을 만드는 법을 배웠습니다.',
  },
  {
    index: '03',
    eyebrow: '안전관리자 경험',
    title: '함께 해결하는 힘',
    description:
      '업무를 빠르게 파악하고 관계자와 정확히 소통하며 해결책을 조율해 왔습니다.',
  },
]

export const skillGroups = [
  {
    index: '01',
    title: 'Front-End',
    delay: 0,
    items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Vite', 'Tailwind CSS'],
  },
  {
    index: '02',
    title: 'Back-End',
    delay: 1,
    items: ['Python', 'Flask', 'FastAPI', 'SQLAlchemy', 'REST API'],
  },
  {
    index: '03',
    title: 'AI / Data',
    delay: 2,
    items: ['Pandas', 'NumPy', 'Scikit-learn', 'XGBoost', 'Optuna', 'OpenAI API'],
  },
  {
    index: '04',
    title: 'Database',
    delay: 0,
    items: ['SQLite', 'PostgreSQL', 'Supabase'],
  },
  {
    index: '05',
    title: 'Deploy & Tools',
    delay: 1,
    items: ['Docker', 'Streamlit', 'Git', 'GitHub', 'VS Code', 'Figma'],
  },
]

export const projects = [
  {
    number: '01',
    title: 'Trading',
    type: '팀 프로젝트',
    description:
      '챗봇부터 프론트엔드, 백엔드, QA까지 서비스 전반을 경험한 주식 정보 웹 프로젝트입니다.',
    accent: 'blue',
    delay: 0,
    githubUrl: 'https://github.com/Y-youngchan/Trading',
    projectUrl: 'https://trading-lake-ten.vercel.app/',
    details: [
      {
        label: 'CONTRIBUTION',
        items: ['프론트엔드', '백엔드', '챗봇', 'QA'],
      },
      {
        label: 'TECH STACK',
        items: ['React', 'Vite', 'Tailwind CSS', 'Python', 'Flask', 'Supabase'],
      },
      {
        label: 'CHATBOT',
        items: ['OpenAI', 'LangChain', 'LangGraph', 'RAG', 'Tool Calling'],
      },
      {
        label: 'API INTEGRATION',
        items: ['KIS', 'Toss', 'Coinone', 'Binance', 'Naver News', 'Finnhub', 'DART', 'Tavily'],
      },
    ],
  },
  {
    number: '02',
    title: '영화 예매 사이트',
    type: '팀 프로젝트',
    description:
      '화면 구현부터 서버 기능과 데이터베이스 연결까지 예매 흐름을 완성한 팀 프로젝트입니다.',
    accent: 'violet',
    delay: 1,
    githubUrl: 'https://github.com/Y-youngchan/movie_260407',
    projectUrl: 'https://filmatique-vfst.onrender.com',
    details: [
      {
        label: 'CONTRIBUTION',
        items: ['프론트엔드', '백엔드', 'DB 연결'],
      },
      {
        label: 'TECH STACK',
        items: ['HTML5', 'CSS3', 'JavaScript', 'Python', 'Flask'],
      },
      {
        label: 'DATABASE',
        items: ['SQLite', 'SQLAlchemy', 'Flask-Migrate'],
      },
      {
        label: 'API INTEGRATION',
        items: ['TMDB', 'Toss Payments'],
      },
      {
        label: 'DEPLOYMENT',
        items: ['Docker'],
      },
    ],
  },
  {
    number: '03',
    title: '계절별 감기약 수요 예측',
    type: '팀 프로젝트',
    description:
      '계절에 따른 감기약 수요를 예측하는 머신러닝·딥러닝 모델을 이끌고 서비스로 구현했습니다.',
    accent: 'navy',
    delay: 0,
    githubUrl: 'https://github.com/Drug2026/Drug_main',
    projectUrl: 'https://huggingface.co/spaces/yyc1327/DrugMain',
    details: [
      {
        label: 'CONTRIBUTION',
        items: ['팀장', '기획', '데이터 전처리', '모델 학습 및 비교', '서비스 구현'],
      },
      {
        label: 'TECH STACK',
        items: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'XGBoost', 'Streamlit'],
      },
      {
        label: 'MODELING',
        items: ['Random Forest', 'XGBoost', 'Ridge', 'Lasso'],
      },
      {
        label: 'METHODS',
        items: ['Grid Search', 'Optuna', 'Bagging', 'Voting', 'Boosting', 'Stacking', '혼합 앙상블'],
      },
    ],
  },
  {
    number: '04',
    title: 'MyPace',
    type: '개인 프로젝트 · 풀스택',
    description:
      '수입을 기준으로 예산, 거래, 카테고리, 캘린더, 리포트를 연결한 개인 재무 관리 웹 서비스입니다.',
    accent: 'sky',
    delay: 1,
    githubUrl: 'https://github.com/Y-youngchan/MyPace',
    projectUrl: null,
    details: [
      {
        label: 'CONTRIBUTION',
        items: ['기획', '프론트엔드', '백엔드', 'Supabase 인증/DB', 'QA'],
      },
      {
        label: 'TECH STACK',
        items: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'FastAPI', 'SQLAlchemy', 'Supabase'],
      },
      {
        label: 'DATABASE',
        items: ['PostgreSQL', 'Supabase', 'Alembic'],
      },
    ],
  },
]