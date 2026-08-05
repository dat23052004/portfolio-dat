import type { Skill } from "@/types";

// Đồng bộ theo mục KỸ NĂNG trong CV (Do_Tien_Dat_CV.pdf).
export const skills: Skill[] = [
  {
    category: "Ngôn ngữ",
    items: ["C#", "OOP", "async/await"],
  },
  {
    category: "Unity",
    items: [
      "Unity 2D",
      "Unity 3D",
      "UI Toolkit",
      "Animation",
      "Physics",
      "Input System",
      "Addressables",
      "Cinemachine",
      "Particle System",
    ],
  },
  {
    category: "Kiến trúc & Workflow",
    items: ["Prefab workflow", "ScriptableObject", "Event System"],
  },
  {
    category: "Tối ưu",
    items: ["Object pooling", "Caching logic"],
  },
  {
    category: "Version Control",
    items: ["Git", "GitHub"],
  },
];
