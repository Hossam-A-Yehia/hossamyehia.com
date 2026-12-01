export const contact = {
  email: "hossamyehya477@gmail.com",
  phone: "01206001955",
  linkedin: "https://www.linkedin.com/in/hossam-yehia-83a623243/",
  github: "https://github.com/Hossam-A-Yehia",
  cv: "/Hossam-Yehia-CV.pdf",
};

export type WorkProject = {
  key: "easyconfirm" | "easyorders" | "daqiq" | "gomla" | "topmb" | "craftscene";
  url: string;
  domain: string;
  image: { en: string; ar: string };
  stack: string[];
};

export const work: WorkProject[] = [
  {
    key: "easyconfirm",
    url: "https://www.easyconfirm.net/",
    domain: "easyconfirm.net",
    image: { en: "/work/easyconfirm-ar.webp", ar: "/work/easyconfirm-ar.webp" },
    stack: ["Next.js", "React", "TypeScript", "React Query", "Zustand", "Tailwind CSS"],
  },
  {
    key: "easyorders",
    url: "https://www.easy-orders.net/",
    domain: "easyorders.eg",
    image: { en: "/work/easyorders-en.webp", ar: "/work/easyorders-ar.webp" },
    stack: ["Next.js", "React", "TypeScript", "Redux Toolkit", "Tailwind CSS"],
  },
  {
    key: "daqiq",
    url: "https://www.daqiqerp.com/",
    domain: "daqiqerp.com",
    image: { en: "/work/daqiq-ar.webp", ar: "/work/daqiq-ar.webp" },
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    key: "gomla",
    url: "https://www.easygomla.com/",
    domain: "easygomla.com",
    image: { en: "/work/gomla-ar.webp", ar: "/work/gomla-ar.webp" },
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    key: "topmb",
    url: "https://www.top-mb.com/",
    domain: "top-mb.com",
    image: { en: "/work/topmb-ar.webp", ar: "/work/topmb-ar.webp" },
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    key: "craftscene",
    url: "https://craftsceneapp.com/",
    domain: "craftsceneapp.com",
    image: { en: "/work/craftscene-en.webp", ar: "/work/craftscene-ar.webp" },
    stack: ["Next.js", "React", "MUI", "Jest"],
  },
];

// `screen`: a real phone screenshot in /public/apps (portrait, ~9:19.5). null shows a neutral placeholder.
export const mobileApps: {
  key: "easyorders" | "easyconfirm" | "gomla" | "topmb";
  play: string;
  appStore: string;
  screen: string | null;
}[] = [
  {
    key: "easyorders",
    play: "https://play.google.com/store/apps/details?id=com.myeasyorders.seller",
    appStore: "https://apps.apple.com/app/id6744579490",
    screen: "/apps/easyorders.webp",
  },
  {
    key: "easyconfirm",
    play: "https://play.google.com/store/apps/details?id=com.easyconfirm.tenant",
    appStore: "https://apps.apple.com/app/id6785236414",
    screen: "/apps/easyconfirm.webp",
  },
  {
    key: "gomla",
    play: "https://play.google.com/store/apps/details?id=com.easygomla.app",
    appStore: "https://apps.apple.com/app/id6827293026",
    screen: "/apps/gomla.webp",
  },
  {
    key: "topmb",
    play: "https://play.google.com/store/apps/details?id=com.topmediabuyers.app",
    appStore: "https://apps.apple.com/app/id6823154721",
    screen: "/apps/topmb.webp",
  },
];

export const sideProjects = [
  {
    key: "erepain",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js"],
    github: "https://github.com/Hossam-A-Yehia/Social_Media-Frontend",
    video: "https://res.cloudinary.com/dimy2zhcs/video/upload/v1709408291/Social_Media/Untitled_video_-_Made_with_Clipchamp_3_pulm91.mp4",
    demo: null,
  },
  {
    key: "carsfix",
    stack: ["React.js", "Redux", "Firebase"],
    github: "https://github.com/Hossam-A-Yehia/Cars-fix-Front-end-React-JS",
    video: "https://res.cloudinary.com/dimy2zhcs/video/upload/v1712588854/auto_fix_yqo3br.mp4",
    demo: "https://cars-fix-front-end-react-js.vercel.app/",
  },
] as const;

export const skills: Record<"core" | "ui" | "data" | "tools" | "also", string[]> = {
  core: ["JavaScript (ES6+)", "TypeScript", "React.js", "Next.js", "HTML5", "CSS3"],
  ui: ["Tailwind CSS", "shadcn/ui", "MUI", "Bootstrap", "Responsive design", "RTL layouts"],
  data: ["React Query", "Redux Toolkit", "Zustand", "REST APIs"],
  tools: ["Git", "GitHub", "Jest", "Vercel", "AWS", "AI-assisted development"],
  also: ["React Native", "Expo", "Shopify storefronts", "Shopify apps"],
};
