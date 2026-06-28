// ============================================================
// EDIT THIS FILE to update everything on the site.
// Replace the placeholder values below with your real details.
// ============================================================

export const profile = {
  name: "I ' M POOJA",
  initials: "POOJA",
  roles: [
    "Full Stack Developer",
    "Frontend Developer",
    "Software Developer",
    "Web Developer",
  ],
  location: "Delhi, India",
  email: "pooja2112ku@gmail.com",
  resumeUrl: "/Pooja-Frontend-Developer.pdf",
  socials: {
    github: "https://github.com/PoojaKumari88",
    linkedin: "https://linkedin.com/in/pooja-kumari21",
    instagram: "https://www.instagram.com/pooja_002112/",
  },
  about: {
    paragraphs: [
      "I'm Pooja Kumari, a passionate Frontend Developer who loves turning ideas into beautiful and functional web applications. With over a year of professional experience, I've worked on ERP systems and corporate websites, building responsive interfaces with React.js, Next.js, TypeScript, Redux Toolkit, and Tailwind CSS.",
      "I enjoy solving real-world problems through clean, reusable code and continuously expanding my skills to stay up to date with the latest web technologies. I'm currently looking for opportunities where I can contribute, grow, and build impactful digital experiences.",
    ],
    highlights: [
      { label: "Years of experience", value: "1+" },
      { label: "Projects", value: "10+" },
      { label: "Technologies", value: "10+" },
    ],
  },
};

export type SkillCategory = {
  category: string;
  items: string[];
};

export const skills: SkillCategory[] = [
  {
    category: "Languages",
    items: ["JavaScript", "TypeScript", "HTML5", "CSS3"],
  },
  {
    category: "Frontend",
    items: ["React.js", "Next.js", "Tailwind CSS", "Redux", "Bootstrap", "jQuery"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express", "MongoDB"],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "VS Code", "Postman", "Vercel"],
  },
  {
    category: "Concepts",
    items: ["REST APIs", "Responsive Design", "Cross-Browser Compatibility", "Performance Optimization"],
  },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  image: string;
  github?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    title: "SHOPPER",
    description:
      "A responsive e-commerce web application featuring product browsing, search, shopping cart, and a seamless user experience with optimized performance.",
    tags: ["React.js", "TypeScript", "Tailwind CSS","Redux Toolkit"],
    image: "/projects/shopper-project.PNG",
    github: "https://github.com/PoojaKumari88/SHOPPER",
    demo: "https://shopper-gamma-five.vercel.app/",
  },
  {
    title: "Aegitek Corporate Website",
    description:
      "A professional corporate website showcasing company services and solutions with responsive layouts, reusable components, and SEO-friendly architecture.",
    tags: ["React.js", "TypeScript", "Tailwind CSS","Responsive Design"],
    image: "/projects/aegitek-project.PNG",
    github: "https://github.com/PoojaKumari88/Aegitek-Corporate-Website",
    demo: "https://aegitek-corporate-website.vercel.app/",
  },
  {
    title: "DashFlow",
    description:
      "A modern project management dashboard built with React.js and TypeScript. Features task management, analytics, responsive design, and reusable UI components for an efficient workflow.",
    tags: ["React.js", "TypeScript", "Tailwind CSS"],
    image: "/projects/dashflow-project.PNG",
    github: "https://github.com/PoojaKumari88/Dashflow",
    demo: "https://dashflow-two.vercel.app/",
  },
];
