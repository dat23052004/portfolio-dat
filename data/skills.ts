import type { Skill } from "@/types";

export const skills: Skill[] = [
  { category: "Lập trình", items: ["C#", "OOP", "async/await", "Delegates & Events"] },
  { category: "Gameplay", items: ["Unity 2D/3D", "Physics", "Animator", "Input System", "Cinemachine"] },
  { category: "Kiến trúc", items: ["State Machine", "ScriptableObject", "Event-driven"] },
  { category: "Multiplayer", items: ["Netcode for GameObjects", "Lobby", "Relay", "Cloud Code"] },
  { category: "UI & hiệu ứng", items: ["uGUI", "DOTween", "ShaderLab", "Particle System"] },
  { category: "Tài nguyên", items: ["Addressables", "Object Pooling", "Caching"] },
  { category: "Công cụ", items: ["Git", "GitHub"] },
];
