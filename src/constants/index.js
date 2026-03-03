import { github, linkedin, telegram, figma, js, react, tailwindcss, vite} from "../assets";

export const navLinks = [
  {
    id: "home",
    title: "Home",
  },
  {
    id: "about",
    title: "About Me",
  },
  {
    id: "skills",
    title: "Skills",
  },
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "contact ",
    title: "Contact",
  },
];


export const skillsData = {
  Frontend: {
    accent: "#a855f7", // Purple-500
    glow: "rgba(168,85,247,0.15)",
    items: ["React.js", "Vite", "JavaScript", "Tailwind CSS"],
  },
  Tools: {
    accent: "#ec4899", // Pink-500
    glow: "rgba(236,72,153,0.15)",
    items: ["Git & GitHub", "GitLab", "VS Code", "Figma", "UI Design basics"],
  },
  Other: {
    accent: "#8b5cf6", // Violet-500
    glow: "rgba(139,92,246,0.15)",
    items: ["Responsive Design", "Component Architecture", "PHP basics", "Python basics", "Flutter basics"],
  },
};

export   const technologies = [
  { name: "React.js", icon: react },
  { name: "Tailwind CSS", icon: tailwindcss},
  { name: "JavaScript", icon: js },
  { name: "Vite", icon: vite},
  { name: "Figma", icon: figma },
];


export const projectsData = [
  {
    id: 1,
    title: "Tesla Clone",
    description: "Built a responsive Tesla-style website. Practiced Git and GitHub team workflow Followed team coding conventions and UI guidelines.",
    tags: ["React.js", "Tailwind CSS", "Vite", "JavaScript"],
    live: "https://all-nighter-tesla-clone.vercel.app/",
    github: "https://github.com/All-Nighter-GitFlow/all-nighter-tesla-clone",
    accent: "#a855f7",
    emoji: "🚗",
  },
  {
    id: 2,
    title: "Apple Clone",
    description: "Cloned the Apple Page Tv&Home Focused on clean layout, responsive desing, and UI consistency.",
    tags: ["React.js", "Tailwind CSS", "Vite", "JavaScript"],
    live: "https://apple-clone-five-zeta.vercel.app/",
    github: "https://github.com/Mr-Savat/AppleClone",
    accent: "#ec4899",
    emoji: "🍏",
  },
  {
    id: 3,
    title: "To do list",
    description: "Built a simple To Do List app implemented Create, Read, Update, and Delete (Crud) features",
    tags: ["React.js", "Tailwind CSS", "Vite", "JavaScript"],
    live: "https://todolist-chi-umber.vercel.app/",
    github: "https://github.com/M🍏🍏r-Savat/Todolist",
    accent: "#8b5cf6",
    emoji: "📋",
  },
  {
    id: 4,
    title: "Weather App",
    description: "Created a weather web application Displayed real-time weather information based on user input location.Practiced working with API adn dynamic data.",
    tags: ["React.js", "Tailwind CSS", "Vite", "JavaScript"],
    live: "https://weather-website-lilac-psi.vercel.app/",
    github: "https://github.com/Mr-Savat/weather-website",
    accent: "#a855f7",
    emoji: "🌤️",
  },
  {
    id: 5,
    title: "MoneyAI",
    description: "Project for international competition of college of science 2025.",
    tags: ["React.js", "JavaScript", "Tailwind"],
    live: "https://my-money-assistant.vercel.app/",
    github: "https://github.com/Mr-Savat/my-money-assistant",
    accent: "#ec4899",
    emoji: "💰",
  },
];

 export const socials = [
    {
      name: "GitHub",
      url: "https://github.com/Mr-Savat",
      icon: github,
      color: "from-purple-500 to-indigo-500",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/savat-chhan-680a023b3/",
      icon: linkedin,
      color: "from-blue-500 to-cyan-500",
    },
    {
      name: "Telegram ( 0967163217 )",
      url: "#",
      icon: telegram,
      color: "from-pink-500 to-rose-500",
    },
  ];




