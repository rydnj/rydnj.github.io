export const siteConfig = {
  name: "Ryan Denny",
  title: "AI Engineer | ML Engineer | Data Scientist",
  description: "Building deployable AI systems. MS in Artificial Intelligence from Northeastern University. Published researcher in Computer Vision.",
  accentColor: "#e94560",
  social: {
    email: "ryandennyjohn@gmail.com",
    linkedin: "https://linkedin.com/in/ryan-denny-02",
    github: "https://github.com/rydnj",
  },

  aboutMe: `I build machine learning and LLM systems for insurance data. At Jeex Innovations I'm the only engineer on the models that predict what each workers' compensation claim will cost, and I take them from the raw payment records all the way to the API the platform calls.\n\nThe data needed work before any modeling could start. Reserve history hadn't survived the migration, so I had the models predict payments instead, and I later caught a truncation that had cut short the labels on about 12% of the training rows. On 22 months of claims the models never saw, the 5% they ranked highest included 93% of the claims that went on to cost more than $10,000 within 180 days. Leadership approved my deployment plan, and the models now run behind an API.\n\nIn my own time I build LLM systems. My latest, ClaimLens, lets people ask questions about health-insurance claims in plain English. A LangGraph agent answers through read-only SQL tools served over MCP, and the database hides patient details from any role that shouldn't see them, so even a jailbroken model can't leak them. It answers 86% of a 150-question benchmark correctly at about $0.0003 a question, and none of 72 red-team runs got through. Before that I built ComplianceScope, which screens SEC filings for compliance risk in under 2 minutes instead of 4–6 hours of an analyst's time.\n\nI have an MS in AI from Northeastern and a First Class Honours BSc in Computer Science from Heriot-Watt, where I co-wrote a Springer paper on recognizing Indian Sign Language from video (97.9% accuracy on INCLUDE-50).\n\nNext, I'm looking for an AI engineering role where I can keep working across the whole problem, from the data to the deployed system. I'm based in Boston and open to remote work or relocating within the US. If that sounds like your team, I'd be glad to talk.`,

  skills: [
    "Python",
    "PyTorch",
    "TensorFlow",
    "LangChain",
    "OpenAI",
    "LangGraph",
    "MCP",
    "Hugging Face",
    "Scikit-learn",
    "XGBoost",
    "LightGBM",
    "SHAP",
    "RAG",
    "NLP",
    "Computer Vision",
    "FastAPI",
    "Flask",
    "PostgreSQL",
    "pgvector",
    "SQL",
    "SQL Server",
    "SQLAlchemy",
    "Docker",
    "AWS",
    "Terraform",
    "SvelteKit",
    "React",
    "TypeScript",
    "Streamlit",
    "WebSockets",
    "Git",
    "Pandas",
    "NumPy",
    "Java",
    "C++",
  ],

  projects: [
    {
      name: "ClaimLens — Governed AI Analyst for Insurance Claims",
      description:
        "Lets non-technical users ask questions about health-insurance claims in plain English. A LangGraph agent answers through an MCP server of read-only SQL tools, and PostgreSQL masks patient data by role, so the controls hold even if the model is jailbroken. 86% correct on a 150-question benchmark at $0.0003 a question, the best value of nine setups (three designs on three models), and 0 of 72 red-team runs got through. Prompt caching cut the cost per question by 74% with no loss of accuracy. Built on synthetic data: 10,000 Synthea patients and 1.26M claims.",
      link: "https://github.com/rydnj/claimlens",
      skills: ["LangGraph", "MCP", "PostgreSQL", "FastAPI", "Next.js", "Langfuse", "Terraform", "AWS"],
    },
    {
      name: "ComplianceScope — AI Financial Compliance Analyst",
      description:
        "Cuts SEC filing compliance screening from 4–6 analyst hours to under 2 minutes. It pulls filings from EDGAR, parses the HTML and embeds sections for semantic search, then flags risk across 7 compliance categories in two tiers: keyword patterns first, then LLM classification with confidence-based deduplication. It answers compliance questions with citations in under 3 seconds (RAG on pgvector, grounded GPT-4o-mini generation).",
      link: "https://github.com/rydnj/ComplianceScope-AI-Financial-Compliance-Analyst",
      skills: ["FastAPI", "LangChain", "OpenAI", "pgvector", "PostgreSQL", "Streamlit", "Docker", "AWS"],
    },
    {
      name: "ChurnScope — Customer Churn Analytics Platform",
      description:
        "Predicts churn on 1M+ e-commerce transactions (Random Forest, AUC 0.92) with RFM segmentation, finding 1,471 at-risk customers who account for £2.8M in historical revenue. Multi-source retail data loads into a star-schema PostgreSQL warehouse with automated cleaning and validation. Forecasts 6-month revenue at 13.6% MAPE, choosing among ARIMA, SARIMA and Prophet with walk-forward validation. Results surface in a React/TypeScript dashboard.",
      link: "https://github.com/rydnj/churnscope",
      skills: ["Scikit-learn", "Prophet", "PostgreSQL", "React", "TypeScript"],
    },
    {
      name: "SyncBoard — Real-Time Collaborative Kanban Board",
      description:
        "Real-time collaborative workspace where teams create rooms, organize tasks on a kanban board, and see each other's changes instantly via WebSockets. Features live presence tracking, drag-and-drop cards, and persistent state. Key metrics: Sub-50ms WebSocket latency · 15+ concurrent users · 100% board state consistency.",
      link: "http://34.198.77.126:3000/",
      skills: ["SvelteKit", "FastAPI", "PostgreSQL", "WebSockets", "Docker", "AWS"],
    },
    {
      name: "LSeg — Language-Driven Semantic Segmentation",
      description:
        "Zero-shot semantic segmentation model combining DPT and CLIP encoders. Achieved 58% accuracy on ADE20K using only natural language supervision — no pixel-level training labels. Custom ViTWrapper enables arbitrary input sizes via position embedding interpolation.",
      link: "https://github.com/rz-collab/ML_Project",
      skills: ["PyTorch", "PyTorch Lightning", "CLIP", "DPT", "MSeg"],
    },
  ],

  experience: [
    {
      company: "Jeex Innovations",
      title: "Software Engineer (AI/ML)",
      dateRange: "May 2026 – Present · Remote",
      description:
        "Sole engineer on reserve prediction for a workers' compensation claims platform, building the models that forecast what each open claim will cost.",
      bullets: [
        "Built LightGBM Tweedie models that forecast each claim's paid losses over the next 90 and 180 days, medical and indemnity separately, replacing a legacy process trained on adjusters' estimates.",
        "On a 22-month out-of-time test, the 5% of claims the models ranked highest contained 93% of those that went on to cost more than $10K within 180 days (AUC 0.96–0.99).",
        "Built the training set from ~511K migrated payment transactions (T-SQL on SQL Server, exported to Parquet, modeled in Python).",
        "Audited the data before modeling. Reserve history hadn't migrated, so I re-scoped the target to incremental paid losses.",
        "Caught silent defects that would have biased the models: label truncation in ~12% of training rows, a tail-factor estimation error, and a volume break from a client offboarding, which I handled with censoring.",
        "Benchmarked against a frequency × severity challenger model and explained the drivers with SHAP.",
        "Wrote the deployment and cost proposal that leadership approved, served the models behind an API, and handed integration to the .NET / Angular platform team.",
      ],
    },
    {
      company: "Space42 (Bayanat Smart Services)",
      title: "Data Science Intern",
      dateRange: "May 2022 – July 2022",
      bullets: [
        "Raised spam-classification F1 by 10% in two months with a proof of concept that benchmarked XGBoost against logistic regression, reducing manual data processing on legacy systems.",
        "Cut production inference latency by 15% while keeping accuracy above 90%, by tuning model selection and pipeline configuration.",
        "Wrote the data analysis and validation reports stakeholders used to review the models.",
      ],
    },
  ],

  education: [
    {
      school: "Northeastern University",
      degree: "Master of Science in Artificial Intelligence",
      dateRange: "Jan 2024 – Dec 2025",
      achievements: [
        "GPA: 3.54",
        "Published research in Computer Vision (Springer LNNS, ICITA 2023)",
      ],
    },
    {
      school: "Heriot-Watt University",
      degree: "Bachelor of Science (Hons) in Computer Science",
      dateRange: "Sep 2020 – Jul 2023",
      achievements: [
        "First Class with Honours (Equivalent to ~4.0 GPA)",
      ],
    },
  ],
};