export interface Experience {
  company: string;
  subCompany?: string;
  role: string;
  subRole?: string;
  subRole2?: string;
  years: string;
  location?: string;
  logo?: string;
  minimizedInfo: string;
  maximizedInfo: string;
}

export interface Project {
  title: string;
  category: string;
  description: string;
  skills?: string[];
  thumbnails?: string[];
  heroImage?: string;
  link?: string;
}

export const PORTFOLIO_DATA = {
  name: "Ivan Sostaric",  
  role: "University of Guelph",
  specialization: "Computer Science Major | Business Minor | AI Specialization",
  bio: "I'm pursuing a Bachelor of Computing in Computer Science at the University of Guelph, specializing in Artificial Intelligence with a Business minor. My background combines software engineering, data analytics, and AI, with a focus on building full-stack applications with robust architecture, scalable backends, and intuitive frontends. The intersection of AI and business is also a key interest of mine, especially using data, automation, and intelligent systems to improve decision-making, create better products, and turn technical ideas into practical value.",
  email: "ivansostaric64@gmail.com",
  github: "https://github.com/Ivansost",
  linkedin: "https://www.linkedin.com/in/ivansost/",
  resume: "/Ivan_Sostaric_Resume.pdf",
  skills: [
    "Python", "SQL", "Java", "C/C++", "JavaScript", "HTML/CSS", "R",
    "React", "Node.js", "Next.js", "Flask", "Shopify Polaris",
    "Power BI", "Tableau", "Git", "Databricks", "Azure", "AWS", "Docker", "Jira", "Agile (Scrum)",
    "pandas", "NumPy", "SQLite", "Matplotlib", "GraphQL", "REST APIs"
  ],
  experience: [
    {
      company: "TD Bank",
      role: "AI2 Business Intelligence Intern",
      years: "Jan 2027 - Apr 2027",
      location: "Toronto, Ontario",
      logo: "/td.png",
      minimizedInfo: "Incoming Winter 2027 in the Analytics, Insights & Artificial Intelligence (AI2) group.",
      maximizedInfo: ""
    },
    {
      company: "Bank of Montreal",
      role: "Technology Research Intern",
      years: "Sep 2026 - Dec 2026",
      location: "Toronto, Ontario",
      logo: "/bmo.png",
      minimizedInfo: "Built research automation in Python and developed features for BMO’s IdeaVerse platform.",
      maximizedInfo: [
        "• Cut data retrieval runtime from 10 minutes to 20 seconds using dynamic request batching.",
        "• Built a Python LLM pipeline to classify 350+ technology articles per week by research priority.",
        "• Developed React and JavaScript features to support idea submissions and events on BMO’s IdeaVerse platform.",
        "• Automated Python workflows to score technology impact, adoption maturity, and risk for BMO-wide reporting.",
      ].join("\n")
    },
    {
      company: "Bank of Montreal",
      role: "Anti-Money Laundering Analyst Intern",
      years: "May 2026 - Aug 2026",
      location: "Toronto, Ontario",
      logo: "/bmo.png",
      minimizedInfo: "Built an AI-assisted reporting workflow and investigated high-volume transaction alerts.",
      maximizedInfo: [
        "• Developed an AI-assisted workflow that turns client and transaction data into investigation reports.",
        "• Reduced investigation time by 85% by automating report generation.",
        "• Conducted AML investigations involving high-volume transaction alerts and used SQL to identify risk patterns.",
        "• Piloted the workflow with 20 investigators ahead of a planned team-wide rollout.",
      ].join("\n")
    },
    {
      company: "Helios Technology Solutions",
      role: "Solutions Engineer Intern",
      years: "May 2025 - Aug 2025",
      location: "Cambridge, Ontario",
      logo: "/helios.png",
      minimizedInfo: "Built Shopify migration tools in Python and developed and tested Shopify integrations.",
      maximizedInfo: [
        "• Built a Python migration tool that processed 300 products per minute, cutting Shopify migrations from 8 hours to 1 hour.",
        "• Transformed high-volume datasets with Pandas and optimized API queries for Shopify migrations.",
        "• Deployed migration tools with AWS Lambda and Amazon RDS to improve scalability and reliability.",
        "• Built and tested Shopify integrations using JavaScript, Remix, and Polaris.",
      ].join("\n")
    },
    {
      company: "Conservation Halton",
      role: "Snowboard Instructor",
      years: "Dec 2023 - Mar 2024",
      logo: "/conservation-halton.png",
      minimizedInfo: "Taught snowboarding and skiing to all age groups, focusing on safety, tailored instruction, and clear communication.",
      maximizedInfo: "• Taught new snowboarders and skiers of all ages with a focus on proper techniques and safety.\n• Appropriate communication with individuals of all ages\n• Developed problem-solving, leadership and teamwork skills.\n• Tailored instructions to various skill and knowledge levels."
    },
    {
      company: "Users Self Storage and Warehousing",
      role: "I.T. and Business Associate",
      years: "Jun 2022 - Sep 2023",
      logo: "/users-self-storage.png",
      minimizedInfo: "Designed and maintained IT systems, managed web assets, supported financial tracking, and handled customer-facing storage operations.",
      maximizedInfo: "• Designed, implemented, and maintained all IT systems from the ground up\n• Developed and managed the company website, ensuring seamless functionality and regular updates\n• Created and maintained financial tracking spreadsheets using Excel and Quickbooks\n• Customer Liaison, including storage unit rentals and inquiries"
    }
  ] as Experience[],
  volunteering: [] as Experience[],
  education: [
    {
      company: "Honours Bachelor of Computing (B.Comp.)",
      subCompany: "University of Guelph",
      role: "Computer Science Major",
      subRole: "Business Minor",
      subRole2: "AI Specialization",
      years: "Sep 2024 - Apr 2028",
      logo: "/guelph.png",
      minimizedInfo: "",
      maximizedInfo: "I am currently pursuing a Bachelor of Computing in Computer Science at the University of Guelph, specializing in Artificial Intelligence. My coursework is building a strong foundation in algorithms, data structures, operating systems, systems design, and machine learning, which are directly applicable to building reliable software, scalable systems, and intelligent tools that solve real-world problems. Alongside my major, I am completing a Business minor that complements my technical background by helping me understand how AI intersects with business strategy, product development, operations, and decision-making. I am especially interested in how AI can help companies work more efficiently, uncover better insights from data, and turn technical innovation into practical value."
    }
  ] as Experience[],
  projects: [
    {
      title: "Token Atlas",
      category: "ML Visualization / Full Stack",
      description: "I built Token Atlas to make next-token generation easier to see. It runs a 494M-parameter open-weight model, maps its 151,665-token vocabulary in 3D, and streams each decision into an interface where candidates, probabilities, attention links, and the completed path can be inspected and replayed.",
      skills: ["Python", "PyTorch", "FastAPI", "React", "Three.js", "WebSockets", "UMAP", "Docker"],
      heroImage: "/project/TokenAtlas/token-atlas-overview.jpg",
      link: "/projects/token-atlas"
    },
    {
      title: "GitZero",
      category: "Python CLI / ML Tooling",
      description: "I built GitZero as a Python CLI that scans local folders or public GitHub repositories for signals consistent with AI-generated or AI-assisted code. It combines 25+ git-history and static-code signals, explainable risk scoring, false-positive guards, JSON/CSV exports, and an optional calibrated Random Forest probability.",
      skills: ["Python", "Typer", "Rich", "PyDriller", "scikit-learn", "Static Analysis", "Testing"],
      heroImage: "/project/GitZero/mainreport.png",
      link: "/projects/gitzero"
    },
    {
      title: "Credit Risk Analysis",
      category: "Machine Learning",
      description: "I built a credit risk scoring project using the UCI Credit Card dataset, which contains 30,000 customer records with demographic, financial, and repayment history data. The goal was to explore real world credit behavior, uncover patterns in default risk, and build a model that can predict which customers are more likely to default on their next payment.",
      skills: ["Data Analysis", "SQL", "Machine Learning"],
      heroImage: "/project/creditRisk/MOSTLIKELYDEFAULT.png",
      link: "/projects/credit-risk"
    },
    {
      title: "Detecting Money Laundering Using Network Analytics",
      category: "Data Analytics",
      description: "I parsed and explored a large-scale financial transaction dataset using SQL, then modeled account relationships as a transaction network in Python with NetworkX. The project combines graph analytics, risk scoring, and Power BI visualizations to surface suspicious clusters, central accounts, and fund-dispersion patterns commonly associated with AML investigations.",
      skills: ["SQL", "Python", "NetworkX", "Power BI", "AML Analytics"],
      heroImage: "/project/AML/Graph.png",
      link: "/projects/aml"
    },
    {
      title: "TravelPal - GDSCHacks 2025",
      category: "Full Stack AI App",
      description: "Built at GDSCHacks 2025, TravelPal is a green AI-powered trip planner that generates personalized, eco-conscious itineraries with Gemini. My team built a full-stack app with Next.js, Convex, Clerk, Vapi, and carbon-aware planning features to help users understand the environmental impact of each trip.",
      skills: ["Next.js", "Convex", "Google Gemini", "Clerk", "Vapi"],
      heroImage: "/project/TravelPal/page.jpg",
      link: "/projects/travelpal"
    }
  ] as Project[]
};
