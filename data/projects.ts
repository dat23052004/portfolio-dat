import type { Project } from "@/types";

export const projects: Project[] = [
 {
  slug: "magic-bloom",
  title: "Magic Bloom",
  shortDescription:
    "A casual color sorting puzzle game where players organize colored liquids into separate tubes.",
  fullDescription:
    "Magic Bloom is a casual puzzle game inspired by the popular water sort genre. Players must carefully pour and organize different colored liquids into separate tubes, following simple rules but requiring strategic thinking to solve each level. The game features smooth animations, satisfying visual feedback, and progressively challenging puzzles. Designed for mobile platforms, it focuses on intuitive controls, relaxing gameplay, and engaging level design.",
  thumbnailUrl: "/images/projects/magic-bloom/magic_bloom_thumbnail.jpg",
  images: [
    "/images/projects/magic-bloom/magic_bloom1.png",
    "/images/projects/magic-bloom/magic_bloom2.png",
    "/images/projects/magic-bloom/magic_bloom3.png",
    "/images/projects/magic-bloom/agic_bloom4.png",
  ],
  youtubeVideoId: "4_IG2pqKHfw",
  techStack: ["Unity", "C#", "DOTween", "UI System"],
  role: "Solo Developer",
  duration: "2025-2026",
  links: [],
  featured: false,
  order: 4,
},
{
  slug: "anti-stress",
  title: "Anti Stress",
  shortDescription:
    "A collection of simple and satisfying mini-games designed to relieve stress.",
  fullDescription:
    "Anti Stress is a casual mobile game that offers a variety of interactive mini-games aimed at relaxation. Players can engage in activities like popping bubbles, fidget interactions, and soothing tactile simulations. The game emphasizes satisfying feedback, smooth animations, and calming sound effects to help users unwind anytime.",
  thumbnailUrl: "/images/antistress/antistress_thumbnail.png",
  images: [
    "/images/antistress/antistress1.png",
    "/images/antistress/antistress3.png",
    "/images/antistress/ntistress4.png",
    "/images/antistress/antistress5.png",
  ],
  youtubeVideoId: "RSCJJrM-_XE",
  techStack: ["Unity", "C#", "Physics", "DOTween"],
  role: "Solo Developer",
  duration: "2025-2026",
  links: [],
  featured: false,
  order: 5,
},
{
  slug: "move-stop-move",
  title: "Move Stop Move",
  shortDescription:
    "A timing-based arcade game where players must move only at the right moments.",
  fullDescription:
    "Move Stop Move is a fast-paced arcade game that challenges players to move strategically while avoiding detection or obstacles. The core mechanic revolves around timing — players can only move during safe moments and must stop instantly when danger appears. The game tests reflexes, precision, and decision-making under pressure.",
  thumbnailUrl: "/images/move-stop-move/movestopmove_thumbnail.webp",
  images: [
    "/images/move-stop-move/msm1.png",
   "/images/move-stop-move/msm2.png",
   "/images/move-stop-move/msm3.png",
   "/images/move-stop-move/msm4.png",
  ],
  youtubeVideoId: "LzFs5jgypJQ",
  techStack: ["Unity", "C#", "Physics", "Animation"],
  role: "Solo Developer",
  duration: "2024-2025",
  links: [],
  featured: false,
  order: 6,
},
{
  slug: "pixel-adventure",
  title: "Pixel Adventure",
  shortDescription:
    "A 2D pixel-art platformer featuring exploration, enemies, and classic gameplay.",
  fullDescription:
    "Pixel Adventure is a retro-style 2D platformer inspired by classic games. Players control a brave adventurer navigating through handcrafted levels filled with traps, enemies, and hidden secrets. The game features smooth movement mechanics including jump, wall slide, and attack combos, along with pixel-perfect visuals and nostalgic sound design.",
  thumbnailUrl: "/images/pixel-adventure/pixel_adventure_thumbnail.jpg",
  images: [
    "/images/pixel-adventure/pa4.png",
    "/images/pixel-adventure/pa2.png",
    "/images/pixel-adventure/pa1.png",
    "/images/pixel-adventure/pa3.png",
  ],
  youtubeVideoId: "mQMBe6dolgI",
  techStack: ["Unity", "C#", "Tilemap", "Animator"],
  role: "Solo Developer",
  duration: "2025",
  links: [],
  featured: true,
  order: 7,
},
];
