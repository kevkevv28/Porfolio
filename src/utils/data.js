//to be type manually
import {
  Code2,
  GraduationCap,
  Briefcase,
  Award,
  Rocket,
  Heart,
  Coffee,
  BookOpen,
  Zap,
  Database,
  Server,
  Cloud,
  Mail,
  MapPin,
  Phone,
  Wrench,
  Cpu,
  PenTool,
  Lightbulb,
  User,
} from "lucide-react";

// import { FiGitHub, FiLinkedin, FiTwitter } from "react-icons/fi";

import PROJECT_IMG_1 from "../assets/images/project1.png";
import PROJECT_IMG_2 from "../assets/images/project2.jpg";
import PROJECT_IMG_3 from "../assets/images/project3.jpg";
import PROJECT_IMG_4 from "../assets/images/project4.jpg";
import PROJECT_IMG_5 from "../assets/images/project5.jpg";
import { FiFacebook, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
// import PROJECT_IMG_6 from "../assets/images/project-/.img";
// import PROJECT_IMG_7 from "../assets/images/project-/.png";

export const SKILLS_CATEGORY = [
  {
    title: "Frontend",
    icon: Code2,
    description: "Crafting modern, responsive, and dynamic user interfaces.",
    skills: [
      { name: "React.js", level: 70, color: "bg-cyan-500" },
      { name: "TypeScript ", level: 75, color: "bg-blue-700" },
      { name: "Next.js", level: 60, color: "bg-gray-800" },
      { name: "Tailwind CSS", level: 60, color: "bg-sky-400" },
      { name: "Framer Motion", level: 50, color: "bg-pink-500" },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    description: "Building scalable APIs and managing server-side logic.",
    skills: [
      { name: "Node.js", level: 70, color: "bg-green-600" },
      { name: "Express.js", level: 65, color: "bg-gray-700" },
      { name: "PHP", level: 75, color: "bg-indigo-500" },
      { name: "Laravel", level: 60, color: "bg-red-500" },
      { name: "RESTful APIs", level: 60, color: "bg-blue-600" },
    ],
  },
  {
    title: "Database",
    icon: Database,
    description: "Designing and managing efficient, reliable data storage.",
    skills: [
      { name: "MySQL", level: 75, color: "bg-blue-600" },
      { name: "MongoDB", level: 65, color: "bg-green-500" },
      { name: "Firebase", level: 20, color: "bg-amber-400" },
    ],
  },
  {
    title: "Tools & Workflow",
    icon: Wrench,
    description: "Version control, deployment, and modern development tools.",
    skills: [
      { name: "Git & GitHub", level: 80, color: "bg-gray-800" },
      { name: "Vite", level: 65, color: "bg-purple-500" },
      { name: "VS Code", level: 85, color: "bg-blue-400" },
      { name: "Postman", level: 70, color: "bg-orange-400" },
      { name: "Figma", level: 60, color: "bg-pink-400" },
    ],
  },
  //   {
  //     title: "Other Skills",
  //     icon: Cpu,
  //     description: "Foundational knowledge for full-stack web development.",
  //     skills: [
  //       { name: "Responsive Design", level: 85, color: "bg-teal-400" },
  //       { name: "API Integration", level: 70, color: "bg-indigo-400" },
  //       { name: "Authentication (JWT, OAuth)", level: 65, color: "bg-gray-600" },
  //       { name: "Problem Solving", level: 80, color: "bg-green-400" },
  //     ],
  //   },
];

export const STATS = [
  { label: "Projects Completed", number: "5+" },
  { label: "Years of Experience", number: "1+" },
  { label: "Technologies Mastered", number: "10+" },
  { label: "Client Satisfaction", number: "100%" },
];

export const TECH_STACK = [
  "JavaScript",
  "HTML5",
  "CSS3",
  "Vite",
  "Figma",
  "notion",
  "Slack",
];

export const PROJECTS = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "A full-featured e-commerce platform with user authentication",
    image: PROJECT_IMG_1,
    tags: ["React", "Node.js", "Express", "MongoDB"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
    category: "Full Stack",
  },
  {
    id: 2,
    title: "Portfolio Website",
    description:
      "A personal portfolio built with React and Framer Motion to showcase projects and skills.",
    image: PROJECT_IMG_2,
    tags: ["React", "Tailwind CSS", "Framer Motion"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
    category: "Frontend",
  },
  {
    id: 3,
    title: "Restaurant Ordering App",
    description:
      "A mobile-friendly food ordering system with menu filtering, order tracking, and admin dashboard.",
    image: PROJECT_IMG_3,
    tags: ["Next.js", "Firebase", "Tailwind CSS"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
    category: "Full Stack",
  },
  {
    id: 4,
    title: "Task Management Dashboard",
    description:
      "A Trello-like task manager that helps users organize and prioritize their workflow efficiently.",
    image: PROJECT_IMG_4,
    tags: ["Vue", "Pinia", "Firebase", "Vite"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
    category: "Frontend",
  },
  {
    id: 5,
    title: "Movie Review System",
    description:
      "A web app that allows users to browse, rate, and review movies with genre-based filtering.",
    image: PROJECT_IMG_5,
    tags: ["Laravel", "MySQL", "Tailwind CSS", "Alpine.js"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
    category: "Backend",
  },
];

export const JOURNEY_STEPS = [
  {
    year: "2021",
    title: "Started Coding Journey",
    company: "Self-Taught",
    description:
      "Began learning web development with HTML, CSS, and JavaScript through online tutorials and personal projects.",
    icon: Code2,
    color: "bg-blue-500",
  },
  {
    year: "2022",
    title: "Frontend Foundations",
    company: "Personal Projects",
    description:
      "Built small projects like portfolio websites and simple apps to strengthen understanding of React and responsive design.",
    icon: Rocket,
    color: "bg-green-500",
  },
  {
    year: "2023",
    title: "Internship Experience",
    company: "Tech Solutions PH",
    description:
      "Worked on a web-based inventory management system, gaining hands-on experience with teamwork and version control.",
    icon: Briefcase,
    color: "bg-purple-500",
  },
  {
    year: "2024",
    title: "Graduated in IT",
    company: "Cavite State University",
    description:
      "Earned a Bachelor's degree in Information Technology, focusing on web technologies and software engineering.",
    icon: GraduationCap,
    color: "bg-yellow-500",
  },
  {
    year: "2025",
    title: "Full-Stack Developer Path",
    company: "Freelance & Continuous Learning",
    description:
      "Expanding knowledge in backend frameworks, databases, and modern tools to build scalable web applications.",
    icon: Rocket,
    color: "bg-pink-500",
  },
];

export const PASSIONS = [
  {
    icon: Heart,
    title: "User Experience",
    description:
      "Crafting intuitive, visually appealing interfaces that users love to interact with.",
  },
  {
    icon: PenTool,
    title: "Creative Design",
    description:
      "Transforming ideas into pixel-perfect designs that balance creativity with functionality.",
  },
  {
    icon: Lightbulb,
    title: "Problem Solving",
    description:
      "Finding smart, efficient solutions to complex technical challenges in development.",
  },
  {
    icon: User,
    title: "Collaboration",
    description:
      "Enjoying teamwork, open communication, and shared learning to achieve project success.",
  },
];

export const CONTACT_INFO = [
  {
    icon: MapPin,
    label: "Location",
    value: "Cavite, PH",
  },
  {
    icon: Mail,
    label: "Email",
    value: "kevinwilsonlee28@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+63 912 345 6789",
  },
];

export const SOCIAL_LINKS = [
  {
    name: "GitHub",
    icon: FiGithub,
    url: "https//github.com",
    color: "hover:text-white",
    bgColor: "hover:bg-black/50",
  },
  {
    name: "LinkedIn",
    icon: FiLinkedin,
    url: "https://linkedin.com/in/kevinwilsonlee",
    color: "hover:text-blue-400",
    bgColor: "hover:bg-blue-500/10",
  },
  {
    name: "Facebook",
    icon: FiFacebook,
    url: "https://facebook.com/kevinwilsonlee",
    color: "hover:text-blue-500",
    bgColor: "hover:bg-blue-500/10",
  },
  {
    name: "Email",
    icon: FiMail,
    url: "mailto:kevinwilson.dev@gmail.com",
    color: "hover:text-green-400",
    bgColor: "hover:bg-green-500/10",
  },
];
