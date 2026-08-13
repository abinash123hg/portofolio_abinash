export const PROFILE = {
  name: "Abinash Swain",
  role: "B.Tech AI & Machine Learning Student",
  year: "3rd Year",
  degree: "B.Tech — Artificial Intelligence & Machine Learning (AIML)",
  university: "Centurion University of Technology and Management, Bhubaneswar",
  email: "swainabinash839@gmail.com",
  github: "https://github.com/abinash123hg",
  orcid: "https://orcid.org/0009-0008-2421-4739",
  summary:
    "I'm a third-year B.Tech student in Artificial Intelligence & Machine Learning who likes turning messy data into tools people can actually use. I build with Python, train and evaluate ML models, and ship them as interactive apps.",
};

export const SOCIALS = [
  { id: "email", label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}`, tint: "from-sky-500 to-blue-600" },
  { id: "github", label: "GitHub", value: "abinash123hg", href: PROFILE.github, tint: "from-slate-600 to-slate-800" },
  { id: "orcid", label: "ORCID", value: "0009-0008-2421-4739", href: PROFILE.orcid, tint: "from-emerald-500 to-teal-600" },
  { id: "linkedin", label: "LinkedIn", value: "Coming soon", href: null, tint: "from-indigo-500 to-violet-600" },
] as const;

export const SKILLS: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "SQL", "JavaScript", "HTML", "CSS"] },
  { group: "ML & AI", items: ["Machine Learning", "Deep Learning", "Artificial Neural Networks", "Scikit-learn"] },
  { group: "Data", items: ["NumPy", "Pandas", "Data Analysis", "Data Visualization", "Plotly"] },
  { group: "Build & Ship", items: ["Streamlit", "React", "Git", "GitHub"] },
];

export type Project = {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  problem: string;
  features: string[];
  stack: string[];
  demo: string | null;
  repo: string | null;
  accent: string;
};

export const PROJECTS: Project[] = [
  {
    id: "safedrive-ai",
    name: "SafeDrive AI",
    category: "Applied ML · Road Safety",
    tagline: "AI-powered road safety and accident severity analysis",
    description:
      "SafeDrive AI studies historical accident records and predicts how severe an incident is likely to be for a given road, area and condition profile. It turns raw accident data into risk signals a rider, driver or planner can read at a glance.",
    problem:
      "Accident data is published, but it rarely reaches the people making everyday travel decisions. SafeDrive AI makes that data usable: which areas carry more risk, under which conditions, and what to do about it.",
    features: [
      "Accident severity prediction from trained ML models",
      "Area-level risk analysis and hotspot detection",
      "Weather and condition-based risk factors",
      "Historical accident data exploration and charts",
      "Plain-language road safety recommendations",
    ],
    stack: ["Python", "Scikit-learn", "Pandas", "NumPy", "Streamlit", "Plotly"],
    demo: "https://safedrive-ai.streamlit.app",
    repo: PROFILE.github,
    accent: "from-sky-500 via-blue-600 to-indigo-700",
  },
  {
    id: "viral-predictor",
    name: "Viral Predictor",
    category: "AI/ML · Content Analytics",
    tagline: "Predicting the reach potential of a piece of content",
    description:
      "A machine learning tool that scores content on its likelihood of spreading, based on structural and textual signals rather than guesswork. Built as part of a wider SEO/content checker suite.",
    problem:
      "Creators publish first and learn later. This model gives an upfront estimate plus the features driving that estimate, so a post can be improved before it ships.",
    features: [
      "Virality scoring from a trained model",
      "Feature-level breakdown of what helps or hurts",
      "Instant feedback loop inside a Streamlit UI",
      "Works alongside SEO checks in the same app",
    ],
    stack: ["Python", "Scikit-learn", "Pandas", "Streamlit"],
    demo: "https://seoscheckerai.streamlit.app/Viral_Predictor",
    repo: PROFILE.github,
    accent: "from-violet-500 via-purple-600 to-fuchsia-700",
  },
  {
    id: "csv-intelligence",
    name: "CSV Intelligence",
    category: "Data Analysis · Automation",
    tagline: "Drop in a CSV, get an analysis back",
    description:
      "An automated exploratory data analysis workspace. Upload any CSV and it profiles the columns, surfaces distributions, correlations and data-quality problems, and renders interactive charts without writing a line of code.",
    problem:
      "The first hour of every data project is the same repetitive profiling work. CSV Intelligence compresses that into a single upload.",
    features: [
      "Automatic column profiling and type inference",
      "Missing-value and outlier reporting",
      "Correlation and distribution visualisations",
      "Interactive Plotly charts for any column pair",
    ],
    stack: ["Python", "Pandas", "NumPy", "Plotly", "Streamlit"],
    demo: "https://csvintelligence.streamlit.app/",
    repo: PROFILE.github,
    accent: "from-emerald-500 via-teal-600 to-cyan-700",
  },
  {
    id: "next-build",
    name: "Deep Learning Lab",
    category: "Deep Learning · In progress",
    tagline: "Neural network experiments and notebooks",
    description:
      "An ongoing workspace where I train artificial neural networks on classification and regression problems, track experiments, and write up what actually moved the metric.",
    problem:
      "Tutorials show the happy path. This slot is where I document real training runs — the failures included — as I go deeper into deep learning.",
    features: [
      "ANN architectures built from scratch and with frameworks",
      "Experiment notes and metric tracking",
      "Reusable preprocessing pipelines",
    ],
    stack: ["Python", "NumPy", "Deep Learning", "Artificial Neural Networks"],
    demo: null,
    repo: PROFILE.github,
    accent: "from-amber-500 via-orange-600 to-rose-600",
  },
];

export const EDUCATION = [
  {
    title: "B.Tech — Artificial Intelligence & Machine Learning",
    org: "Centurion University of Technology and Management, Bhubaneswar",
    period: "3rd Year · ongoing",
    detail:
      "Core coursework in machine learning, data structures, statistics and programming, with project work focused on applied ML.",
  },
];

export const WALLPAPERS = [
  { id: "cinematic", label: "Deep blue cinematic" },
  { id: "violet", label: "Blue-violet gradient" },
  { id: "navy", label: "Dark navy glass" },
  { id: "cyan", label: "Soft cyan" },
  { id: "wave", label: "Minimal abstract wave" },
] as const;

export type WallpaperId = (typeof WALLPAPERS)[number]["id"];
