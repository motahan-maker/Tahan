// src/data.ts

import { IconType } from "react-icons";
import { FaLinkedin, FaWhatsapp, FaGithub, FaEnvelope, FaPython, FaDatabase } from "react-icons/fa";
import { SiCplusplus } from "react-icons/si";
import { TbBrandNextjs, TbBrandTailwind, TbBrandTypescript, TbBrandReact, TbBrandHtml5, TbBrandCss3, TbBrandJavascript } from "react-icons/tb";
import { BiBarChart, BiSpreadsheet } from "react-icons/bi";

interface Contact {
  name: string;
  link: string;
  icon: IconType;
  color: string;
}

interface Skill {
  name: string;
  icon: IconType;
  color: string;
}

interface Project {
  title: string;
  description: string;
  tags: string[];
  github: string;
  live?: string;
}

export const USER_INFO = {
  name: "Mohamed Abdel Salam El-Tahan",
  title: "Data Science Student & Aspiring Data Analyst",
  location: "Egypt, Kafr Elsheikh - Fowa",
  email: "stemsecondry@gmail.com",
  whatsapp: "+201018172606",
  linkedin: "https://www.linkedin.com/in/mohamed-abelsalam-40517b32b",
  cvPath: "/mohamed_eltahan_cv.pdf",
  profileImage: "/profile.jpg",
};

export const ACADEMIC_INFO = {
  major: "Data Science",
  faculty: "Faculty of Artificial Intelligence",
  university: "Menoufia University",
  description: "Currently pursuing a degree in Data Science at the Faculty of Artificial Intelligence, Menoufia University. Focused on leveraging data to drive insights and solutions.",
};

export const CONTACTS: Contact[] = [
  {
    name: "LinkedIn",
    link: USER_INFO.linkedin,
    icon: FaLinkedin,
    color: "text-[#0A66C2]",
  },
  {
    name: "WhatsApp",
    link: `https://wa.me/${USER_INFO.whatsapp.replace('+', '')}`,
    icon: FaWhatsapp,
    color: "text-[#25D366]",
  },
  {
    name: "Email",
    link: `mailto:${USER_INFO.email}`,
    icon: FaEnvelope,
    color: "text-[#D44638]",
  },
  {
    name: "GitHub",
    link: "#", // Placeholder
    icon: FaGithub,
    color: "text-[#333]",
  },
];

export const SKILLS: Skill[] = [
  // New Skills
  { name: "Python", icon: FaPython, color: "text-[#3776AB]" },
  { name: "Power BI", icon: BiBarChart, color: "text-[#F2C811]" },
  { name: "Excel", icon: BiSpreadsheet, color: "text-[#217346]" },
  { name: "Microsoft", icon: BiSpreadsheet, color: "text-[#D83B01]" },
  
  // Existing/Relevant Skills
  { name: "Next.js", icon: TbBrandNextjs, color: "text-[#000]" },
  { name: "TypeScript", icon: TbBrandTypescript, color: "text-[#3178C6]" },
  { name: "React", icon: TbBrandReact, color: "text-[#61DAFB]" },
  { name: "Tailwind CSS", icon: TbBrandTailwind, color: "text-[#06B6D4]" },
  { name: "HTML5", icon: TbBrandHtml5, color: "text-[#E34F26]" },
  { name: "CSS3", icon: TbBrandCss3, color: "text-[#1572B6]" },
  { name: "JavaScript", icon: TbBrandJavascript, color: "text-[#F7DF1E]" },
  { name: "C++", icon: SiCplusplus, color: "text-[#00599C]" },
];

export const PROJECTS: Project[] = [
  {
    title: "Data Analysis Project",
    description: "A comprehensive data analysis project demonstrating proficiency in Python, Power BI, and Excel. The project involves data cleaning, exploratory data analysis, and visualization to derive actionable insights from real-world datasets.",
    tags: ["Data Analysis", "Python", "Power BI", "Excel", "Visualization"],
    github: "#", // Placeholder
  },
  // Add other existing projects here if available from previous context, otherwise use placeholders
  {
    title: "Portfolio Website",
    description: "Personal portfolio website built with Next.js and Tailwind CSS, featuring dark/light mode, smooth animations with Framer Motion, and full mobile responsiveness. Showcasing skills, projects, and contact information.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    github: "#", // Placeholder
  },
];

export const NAV_LINKS = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];
