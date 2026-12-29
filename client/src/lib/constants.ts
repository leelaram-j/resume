import { ContactInfo, Education, Experience, Project, Skill } from "./types";

export const personalInfo = {
  name: "Leelaram Jayaraman",
  title: "Lead Software Development Engineer in Test",
  bio: "Experienced SDET specialising in Agentic Quality Engineering, with expertise in architecting and implementing multi-agent, LLM-powered testing workflows using Model Context Protocol (MCP). Experienced in leveraging AI agents to analyse requirements, generate test cases, develop automation scripts, and identify coverage gaps across UI, API, service-level, and unit testing. Strong foundation in test automation architecture, Java, Playwright, Rest Assured, Python, and CI/CD engineering, with proven experience implementing scalable automation frameworks, Test Pyramid strategies, and end-to-end quality solutions across microservices.",
  profileImage: "/src/assets/profile.jpg",
  resumeLink: "/Leelaram_Jayaram_FlowCV_Resume_2026-12-29.pdf"
};

export const experiences: Experience[] = [
  {
    title: "Software Development Engineer in Test - II",
    company: "Jumio India Private Limited",
    period: "07/2021 – 12/2026",
    description: [
      "Agentic Quality Engineering (QE): Architected and implemented a multi-agent AI-driven QE pipeline leveraging LLMs and Model Context Protocol (MCP) for tool integration and agent orchestration. Developed specialised agents for requirement analysis, manual test case generation, and automated test script development aligned with existing framework standards. Enabled systematic identification of automation gaps across end-to-end, service-level and unit testing, streamlining the overall quality engineering lifecycle.",
      "AI/ML Quality Engineering: Owned end-to-end functional and automation testing of machine learning-based solutions across Biometrics, Liveness and Usability domains, ensuring application functionality, integration reliability and quality across diverse use cases.",
      "Test Automation & Performance Engineering: Designed, developed and maintained scalable automation solutions using Java, Playwright, RestAssured and Python, covering UI, API/service and supporting automation requirements. Developed performance and load tests using Gatling to evaluate service performance, scalability and reliability under varying workloads. Integrated automated test execution into Jenkins-based CI/CD pipelines.",
      "Quality Analytics & Leadership Reporting: Designed and developed QA dashboards providing leadership teams with visibility into test execution, automation coverage, defect trends and quality metrics, supporting informed decisions on product quality and release readiness.",
      "Internal Engineering Tool Development: Developed specialised internal tools for image processing and face manipulation to support biometrics testing and address specific image validation and testing requirements.",
      "SDET Team Leadership: Led a team of 3 SDETs, driving technical execution, automation strategy, code reviews, mentoring, task prioritisation and delivery planning while promoting engineering standards and best practices.",
      "Agile Delivery & Continuous Improvement: Facilitated sprint ceremonies, including daily stand-ups and retrospectives, fostering team collaboration, delivery accountability and continuous process improvement.",
    ],
    skills: ["Java", "Playwright", "RestAssured", "Python", "Gatling", "Jenkins", "LLMs", "MCP", "Agentic AI"],
    icon: "fas fa-briefcase"
  },
  {
    title: "Software Development Engineer in Test",
    company: "A&A Dukaan Financial Services Pvt Ltd (BankBazaar.com)",
    period: "09/2017 – 07/2021",
    description: [
      "Quality Engineering Strategy: Implemented the Test Pyramid approach across multiple BankBazaar microservices, including the flagship Video KYC feature, strengthening test coverage and promoting a balanced testing strategy.",
      "Test Automation Ownership: Owned end-to-end frontend automation using Selenium with Java and backend/API automation using Rest Assured with Java. Identified unit testing opportunities to improve code coverage and automated regression test cases for newly introduced features.",
      "CI/CD & Framework Development: Designed and implemented Jenkins-based CI/CD pipelines across multiple services. Enhanced existing automation frameworks and developed customized testing frameworks to address the automation requirements of various engineering teams.",
      "Team Leadership & Mentorship: Facilitated Scrum ceremonies, including daily stand-ups, sprint planning discussions and retrospectives. Conducted weekly knowledge-sharing sessions on testing tools and emerging technologies, mentoring Manual QEs and enabling their transition into automation.",
      "Test Planning & Strategy: Designed comprehensive test plans for new features, identified test scenarios, and developed detailed test cases to ensure functional coverage and release quality.",
    ],
    skills: ["Selenium", "Java", "RestAssured", "Jenkins", "CI/CD", "Scrum"],
    icon: "fas fa-briefcase"
  },
  {
    title: "Programmer",
    company: "Cognizant Technology Solutions",
    period: "07/2012 – 12/2013",
    description: [
      "Mainframe Testing for CDS (Credit Decisioning System) for Lloyds/Verde Bank of UK. Involved in ST, SIT and Regression, database Testing, defect Tracking and reporting in HP Quality Centre.",
    ],
    skills: ["Mainframe Testing", "Database Testing", "HP Quality Centre", "Regression Testing"],
    icon: "fas fa-briefcase"
  }
];

export const education: Education[] = [
  {
    degree: "Masters of Computer Applications",
    institution: "Anna University",
    period: "09/2019 – 07/2022",
    description: "Post-graduate study in Computer Applications, deepening expertise in software engineering and computing fundamentals.",
    icon: "fas fa-graduation-cap"
  },
  {
    degree: "B.Sc Computer Science",
    institution: "D.G Vaishnav College",
    period: "06/2009 – 06/2012",
    description: "Undergraduate degree in Computer and Information Sciences, building a foundation in programming, algorithms, and software development.",
    icon: "fas fa-graduation-cap"
  },
  {
    degree: "ISTQB Certified Tester",
    institution: "ISTQB",
    period: "2013",
    description: "International Software Testing Qualifications Board certification, validating foundational software testing knowledge and best practices.",
    icon: "fas fa-award"
  }
];

export const frontendSkills: Skill[] = [
  {
    name: "Playwright",
    level: "Advanced",
    percentage: 92
  },
  {
    name: "Selenium",
    level: "Advanced",
    percentage: 90
  },
  {
    name: "RestAssured / API Testing",
    level: "Advanced",
    percentage: 90
  },
  {
    name: "Gatling",
    level: "Advanced",
    percentage: 88
  },
  {
    name: "Java",
    level: "Advanced",
    percentage: 88
  },
  {
    name: "Python",
    level: "Advanced",
    percentage: 88
  },
  {
    name: "JavaScript / TypeScript",
    level: "Advanced",
    percentage: 88
  }
];

export const supportingSkills: Skill[] = [
  {
    name: "Agentic AI / LLMs / MCP",
    level: "Advanced",
    percentage: 85
  },
  {
    name: "Jenkins / CI/CD",
    level: "Advanced",
    percentage: 88
  },
  {
    name: "Docker / Ansible / AWS",
    level: "Intermediate",
    percentage: 70
  },
  {
    name: "MySQL / NoSQL",
    level: "Intermediate",
    percentage: 72
  },
  {
    name: "Git / Maven",
    level: "Advanced",
    percentage: 88
  }
];

export const projects: Project[] = [
  {
    title: "Agentic QE Pipeline",
    description: "Multi-agent AI-driven quality engineering pipeline leveraging LLMs and Model Context Protocol for requirement analysis, test case generation, and automated script development.",
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tags: ["Agentic AI", "LLMs", "MCP", "Python"],
    detailsLink: "#",
    githubLink: "https://github.com/leelaram-j"
  },
  {
    title: "QA Analytics Dashboard",
    description: "Leadership-facing QA dashboard providing visibility into test execution, automation coverage, defect trends and quality metrics to support release readiness decisions.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tags: ["QA Metrics", "Dashboards", "Quality Analytics"],
    detailsLink: "#",
    githubLink: "https://github.com/leelaram-j"
  },
  {
    title: "Biometrics Testing Toolkit",
    description: "Internal tooling for image processing and face manipulation to support biometrics and liveness testing, addressing specific image validation requirements.",
    image: "https://images.unsplash.com/photo-1555952517-2e8e729e0b44?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tags: ["Python", "Image Processing", "Biometrics"],
    detailsLink: "#",
    githubLink: "https://github.com/leelaram-j"
  }
];

export const contactInfo: ContactInfo = {
  email: "leelaram24@icloud.com",
  location: "Chennai, TN, 600082, India",
  phone: "+91 8939948456",
  socialLinks: {
    linkedin: "https://linkedin.com/in/leelaram/",
    github: "https://github.com/leelaram-j",
  }
};
