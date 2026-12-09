// All of the home page's content, and the facts the case studies share. The case studies'
// own text lives in src/pages/work/. Sources: the LinkedIn profile (December 2026), the
// ClaimLens README and Springer's page for the paper. Keep figures in step with LinkedIn.

export const siteConfig = {
  name: "Ryan Denny",
  title: "AI Engineer | ML Engineer | Data Scientist",
  description:
    "AI engineer building machine learning and LLM systems for insurance data. Case studies of ClaimLens and ComplianceScope.",
  url: "https://rydnj.github.io",

  social: {
    linkedin: "https://linkedin.com/in/ryan-denny-02",
    github: "https://github.com/rydnj",
  },

  // The Resume link and button appear only when this file exists in public/.
  resume: "/resume.pdf",

  lede: "I build machine learning and LLM systems for insurance data. I'm looking for an AI engineering role where I can keep working across the whole problem, from the data to the deployed system.",
  now: "Software Engineer (AI/ML) at Jeex Innovations. Based in Boston, open to remote work or relocating within the US.",

  // The three proof points on the home page: the figure comes first.
  proofs: [
    {
      figure: "93%",
      name: "Reserve models at Jeex",
      text: "of the claims that went on to cost more than $10K within 180 days were in the 5% the models ranked highest, on 22 months of claims they never saw.",
      tools: "LightGBM · SHAP · Python",
      href: "/#experience",
    },
    {
      figure: "86%",
      name: "ClaimLens",
      text: "correct on a 150-question benchmark at $0.0003 a question. None of 72 red-team runs got through.",
      tools: "LangGraph · MCP · PostgreSQL",
      href: "/work/claimlens/",
    },
    {
      figure: "Springer",
      name: "Published paper",
      text: "Co-wrote a paper on recognizing Indian Sign Language from video, reaching up to 96.3% on the INCLUDE-50 dataset.",
      tools: "Computer vision · Heriot-Watt",
      href: "https://doi.org/10.1007/978-981-99-8324-7_16",
    },
  ],

  caseStudies: [
    {
      name: "ClaimLens",
      summary:
        "A governed AI analyst for insurance claims. People ask questions in plain English, and the database, not the model, decides what each role can see.",
      key: "86% at $0.0003 a question",
      href: "/work/claimlens/",
    },
    {
      name: "ComplianceScope",
      summary:
        "Screens SEC filings for compliance risk in under 2 minutes instead of 4–6 hours of an analyst's time, and answers questions about them with citations.",
      key: "Under 2 minutes a filing",
      href: "/work/compliancescope/",
    },
  ],

  projects: [
    {
      name: "ChurnScope",
      description:
        "Predicts churn on 1M+ e-commerce transactions (Random Forest, AUC 0.92) with RFM segmentation, finding 1,471 at-risk customers who account for £2.8M in past revenue. Forecasts 6-month revenue at 13.6% MAPE, choosing among ARIMA, SARIMA and Prophet with walk-forward validation.",
      tools: "scikit-learn · Prophet · PostgreSQL · React",
      link: "https://github.com/rydnj/churnscope",
    },
    {
      name: "SyncBoard",
      description:
        "A real-time collaborative kanban board: teams create rooms, move cards and see each other's changes instantly over WebSockets, with live presence. Under 50 ms latency with 15+ concurrent users.",
      tools: "SvelteKit · FastAPI · PostgreSQL · WebSockets",
      link: "https://github.com/rydnj/SyncBoard-Collaborative-Kanban-Board",
    },
    {
      name: "LSeg",
      description:
        "Zero-shot semantic segmentation combining DPT and CLIP encoders: 58% accuracy on ADE20K using only natural language supervision, with no pixel-level labels. A custom ViT wrapper takes any input size by interpolating position embeddings.",
      tools: "PyTorch · CLIP · DPT",
      link: "https://github.com/rz-collab/ML_Project",
    },
  ],

  skills: [
    "Python", "PyTorch", "TensorFlow", "Scikit-learn", "XGBoost", "LightGBM", "SHAP",
    "LangChain", "LangGraph", "MCP", "OpenAI", "Hugging Face", "RAG", "NLP", "Computer Vision",
    "FastAPI", "Flask", "PostgreSQL", "pgvector", "SQL", "SQL Server", "SQLAlchemy",
    "Docker", "AWS", "Terraform", "TypeScript", "React", "SvelteKit", "Streamlit", "WebSockets",
    "Pandas", "NumPy", "Git", "Java", "C++",
  ],

  experience: [
    {
      company: "Jeex Innovations",
      title: "Software Engineer (AI/ML)",
      dateRange: "May 2026 – Present",
      place: "Remote",
      description:
        "Sole engineer on reserve prediction for a workers' compensation claims platform, building the models that forecast what each open claim will cost.",
      // Public wording about an employer stays neutral: no data problems, internal systems,
      // volumes, clients, processes or team structure. There is deliberately no Jeex case study.
      bullets: [
        "Built LightGBM Tweedie models that forecast each claim's paid losses over the next 90 and 180 days, medical and indemnity separately.",
        "On a 22-month out-of-time test, the 5% of claims the models ranked highest contained 93% of those that went on to cost more than $10K within 180 days (AUC 0.96–0.99).",
        "Benchmarked the models against a frequency × severity challenger and explained their drivers with SHAP.",
        "Took the models from the training data through to deployment behind an API.",
      ],
      href: "",
    },
    {
      company: "Space42 (Bayanat Smart Services)",
      title: "Data Science Intern",
      dateRange: "May 2022 – July 2022",
      place: "",
      description: "",
      bullets: [
        "Raised spam-classification F1 by 10% in two months with a proof of concept that benchmarked XGBoost against logistic regression, reducing manual data processing on legacy systems.",
        "Cut production inference latency by 15% while keeping accuracy above 90%, by tuning model selection and pipeline configuration.",
        "Wrote the data analysis and validation reports stakeholders used to review the models.",
      ],
      href: "",
    },
  ],

  education: [
    {
      school: "Northeastern University",
      degree: "MS in Artificial Intelligence",
      dateRange: "Jan 2024 – Dec 2025",
      notes: ["GPA 3.54"],
    },
    {
      school: "Heriot-Watt University",
      degree: "BSc (Hons) Computer Science",
      dateRange: "Sep 2020 – Jul 2023",
      notes: ["First Class Honours (about a 4.0 GPA)"],
    },
  ],

  publication: {
    title: "Deep Spatiotemporal Network Based Indian Sign Language Recognition from Videos",
    authors: "Md Azher Uddin, Ryan Denny and Joolekha Bibi Joolee",
    venue: "ICITA 2022, Springer Lecture Notes in Networks and Systems, vol. 839, pp. 171–181. Published 18 March 2024.",
    summary:
      "Combines deep spatial features from Inception-ResNet-V2 with handcrafted spatiotemporal features (Volume Local Directional Number) and an LSTM encoder-decoder, reaching up to 96.3% on INCLUDE-50.",
    doi: "https://doi.org/10.1007/978-981-99-8324-7_16",
  },
};
