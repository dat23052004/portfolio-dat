import type { Project } from "@/types";

export const projects: Project[] = [
{
  slug: "magic-bloom",
  title: "Magic Bloom",
  shortDescription:
    "A casual color sorting puzzle game where players organize colored liquids into separate tubes.",
  fullDescription:
    "Magic Bloom is a casual water-sort puzzle game built with Unity 6 and C#, featuring 50+ levels, a combo-based scoring system, 3 power-ups (Undo, Add Tube, Shuffle), and a cosmetic shop with coin economy. Architected with a clean separation between domain logic (Rules, TubeModel) and presentation (TubeView), using ScriptableObject-driven level data and a deterministic procedural level generator with custom EditorWindow tooling for batch content creation. Key technical highlights: event-driven UI synced with gameplay state (score, combo, inventory, undo history); polished game feel via DOTween animations (pour arcs, cap closing, score bursts) and zig-zag VFX on tube completion; modular systems for audio (cooldown-based SFX), persistence (PlayerPrefs save layer), and shop (cosmetic equip, IAP scaffold). Applied design patterns include Singleton services, MVC-style view/controller split, and data-driven configuration.",
  thumbnailUrl: "/images/projects/magic-bloom/magic_bloom_thumbnail.jpg",
  images: [
    "/images/projects/magic-bloom/mb1.png",
    "/images/projects/magic-bloom/mb2.png",
    "/images/projects/magic-bloom/mb3.png",
    "/images/projects/magic-bloom/mb4.png",
    "/images/projects/magic-bloom/mb5.png",
  ],
  youtubeVideoId: "4_IG2pqKHfw",
  techStack: ["Unity", "C#", "DOTween", "ScriptableObjects", "UGUI", "DOTween"],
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
    "Anti Stress is a casual mobile game offering a variety of interactive mini-games and toy interactions aimed at relaxation, including 2 mini-games (Memory Flip & Match, Match-3) and 6 toys (drawing, physics-based toss, accelerometer ball, swipe reveal, and more). Built with a Manager-based Singleton architecture combined with Addressables and ScriptableObject-driven configuration for a modular, mobile-optimized design. Key technical highlights: a centralized State Machine (GameManager) coordinating Menu ↔ InGame ↔ InToy flows; Addressables for dynamic prefab load/unload to minimize RAM footprint; an interface-driven contract (IEnvironmentStart) allowing new games/toys to plug in without touching core systems; ScriptableObject configs (layouts, audio cues, environments) enabling data-driven tuning without code changes. Applied design patterns include Singleton, State Machine, Template Method, and Strategy.",
  thumbnailUrl: "/images/antistress/antistress_thumbnail.png",
  images: [
    "/images/antistress/at1.png",
    "/images/antistress/at2.png",
    "/images/antistress/at3.png",
    "/images/antistress/at4.png",
    "/images/antistress/at5.png",
    "/images/antistress/at6.png",
  ],
  youtubeVideoId: "oMraUlsG71o",
  techStack: ["Unity", "C#", "Addressables", "DOTween", "ScriptableObjects", "Physics"],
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
    "/images/pixel-adventure/pa1.png",
    "/images/pixel-adventure/pa2.png",
    "/images/pixel-adventure/pa3.png",
    "/images/pixel-adventure/pa4.png",
  ],
  youtubeVideoId: "eZdXMiEthhA",
  techStack: ["Unity", "C#", "Tilemap", "Animator"],
  role: "Solo Developer",
  duration: "2025",
  links: [],
  featured: true,
  order: 7,
},
];
