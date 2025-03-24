import { ContactInfo, Education, Experience, Project, Skill } from "./types";

export const personalInfo = {
  name: "John Doe",
  title: "Frontend Developer",
  bio: "I'm a passionate frontend developer with 5+ years of experience building beautiful, responsive web applications. I specialize in React, TypeScript, and modern CSS frameworks.",
  profileImage: "/src/assets/profile.svg",
  resumeLink: "/src/assets/JohnDoe-Resume.pdf"
};

export const experiences: Experience[] = [
  {
    title: "Senior Frontend Developer",
    company: "TechCorp Inc.",
    period: "2020 - Present",
    description: "Led frontend development for multiple projects, architecting responsive and accessible web applications with React, TypeScript, and modern CSS frameworks.",
    skills: ["React", "TypeScript", "Tailwind CSS", "Redux"],
    icon: "fas fa-briefcase"
  },
  {
    title: "Frontend Developer",
    company: "WebSolutions LLC",
    period: "2018 - 2020",
    description: "Developed and maintained client-facing web applications, collaborated with designers and backend teams to implement features and ensure responsive design across all devices.",
    skills: ["JavaScript", "Vue.js", "SCSS", "RESTful APIs"],
    icon: "fas fa-briefcase"
  },
  {
    title: "Junior Web Developer",
    company: "DigitalCraft Agency",
    period: "2016 - 2018",
    description: "Assisted in developing client websites, implemented responsive designs, and learned modern web development practices within an agile team environment.",
    skills: ["HTML5", "CSS3", "jQuery", "WordPress"],
    icon: "fas fa-briefcase"
  }
];

export const education: Education[] = [
  {
    degree: "Bachelor of Science in Computer Science",
    institution: "University of Technology",
    period: "2012 - 2016",
    description: "Focused on software engineering and web technologies. Graduated with honors and completed a thesis on responsive web application architectures.",
    icon: "fas fa-graduation-cap"
  },
  {
    degree: "Frontend Development Certification",
    institution: "Tech Academy",
    period: "2017",
    description: "Intensive program covering advanced JavaScript, React, and modern frontend development practices.",
    icon: "fas fa-award"
  }
];

export const frontendSkills: Skill[] = [
  {
    name: "React",
    level: "Advanced",
    percentage: 95
  },
  {
    name: "TypeScript",
    level: "Advanced",
    percentage: 90
  },
  {
    name: "CSS/SCSS",
    level: "Advanced",
    percentage: 95
  },
  {
    name: "Vue.js",
    level: "Intermediate",
    percentage: 75
  }
];

export const supportingSkills: Skill[] = [
  {
    name: "Node.js",
    level: "Intermediate",
    percentage: 70
  },
  {
    name: "Git/GitHub",
    level: "Advanced",
    percentage: 90
  },
  {
    name: "UI/UX Design",
    level: "Intermediate",
    percentage: 65
  },
  {
    name: "CI/CD",
    level: "Intermediate",
    percentage: 75
  }
];

export const projects: Project[] = [
  {
    title: "E-commerce Dashboard",
    description: "A responsive admin dashboard for e-commerce platforms with data visualization and inventory management.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
    tags: ["React", "Redux", "Chart.js"],
    detailsLink: "#",
    githubLink: "https://github.com"
  },
  {
    title: "Health & Fitness App",
    description: "Mobile-first web application for tracking workouts, nutrition, and personal fitness goals.",
    image: "https://images.unsplash.com/photo-1541506618330-7c369fc759b5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
    tags: ["TypeScript", "React Native", "Firebase"],
    detailsLink: "#",
    githubLink: "https://github.com"
  },
  {
    title: "Team Collaboration Tool",
    description: "Real-time collaboration platform for remote teams with task management and communication features.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
    tags: ["Vue.js", "Socket.io", "Express"],
    detailsLink: "#",
    githubLink: "https://github.com"
  }
];

export const contactInfo: ContactInfo = {
  email: "john.doe@example.com",
  location: "San Francisco, California",
  phone: "+1 (555) 123-4567",
  socialLinks: {
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    twitter: "https://twitter.com",
    instagram: "https://instagram.com"
  }
};
