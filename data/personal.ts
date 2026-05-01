import type { PersonalInfo, Experience, Education } from "@/types";

export const personalInfo: PersonalInfo = {
  name: "Đỗ Tiến Đạt",
  title: "Unity Developer",
  tagline: "Creating immersive gaming experiences with Unity & C#",
  bio: [
  "I am a passionate Unity Developer seeking an internship opportunity to further develop my skills in game development and real-time applications.",
  "I have hands-on experience building 2D/3D games with Unity and C#, focusing on gameplay programming, UI systems, and performance optimization. I am eager to learn from experienced teams and contribute to real-world projects.",
],
  email: "dat2305204@gmail.com",
  socialLinks: [
    { platform: "GitHub", url: "https://github.com/dat23052004" },
    { platform: "LinkedIn", url: "https://linkedin.com/in/yourusername" },
    { platform: "Itch.io", url: "https://yourusername.itch.io" },
  ],
  resumeUrl: "/images/profile/cv.pdf",
};

export const experiences: Experience[] = [
];

export const education: Education[] = [
  {
    institution: "FPT University",
    degree: "Eoftware Engineering",
    period: "2022 - 2026",
    details: "Fourth-year students",
  },
];
