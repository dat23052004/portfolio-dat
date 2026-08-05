import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "magic-bloom",
    title: "Magic Bloom",
    shortDescription:
      "Game puzzle giải đố phân loại màu — sắp xếp các loại nước màu vào đúng ống nghiệm.",
    fullDescription:
      "Magic Bloom là một game puzzle water-sort casual được xây dựng bằng Unity 6 và C#, gồm 50+ màn chơi, hệ thống tính điểm theo combo, 3 power-up (Undo, Add Tube, Shuffle) và một cửa hàng vật phẩm trang trí với nền kinh tế coin. Kiến trúc tách bạch rõ ràng giữa domain logic (Rules, TubeModel) và phần presentation (TubeView), sử dụng dữ liệu màn chơi dựa trên ScriptableObject cùng một bộ sinh màn chơi procedural xác định (deterministic) với công cụ EditorWindow tự viết để tạo nội dung hàng loạt. Điểm nổi bật kỹ thuật: UI event-driven đồng bộ với trạng thái gameplay (điểm, combo, túi đồ, lịch sử undo); cảm giác chơi mượt nhờ animation DOTween (đường rót nước, đóng nắp, hiệu ứng điểm) và VFX zig-zag khi hoàn thành ống; các hệ thống module hóa cho audio (SFX có cooldown), lưu trữ (lớp save PlayerPrefs) và shop. Các design pattern áp dụng: Singleton, MVC, và cấu hình data-driven.",
    thumbnailUrl: "/images/projects/magic-bloom/magic_bloom_thumbnail.jpg",
    images: [
      "/images/projects/magic-bloom/mb1.png",
      "/images/projects/magic-bloom/mb2.png",
      "/images/projects/magic-bloom/mb3.png",
      "/images/projects/magic-bloom/mb4.png",
      "/images/projects/magic-bloom/mb5.png",
    ],
    youtubeVideoId: "4_IG2pqKHfw",
    techStack: ["Unity", "C#", "DOTween", "ScriptableObjects", "UGUI"],
    role: "Solo Developer",
    duration: "2025 - 2026",
    links: [
      { label: "GitHub", url: "https://github.com/dat23052004/Magic_Bloom" },
    ],
    featured: true,
    order: 1,
  },
  {
    slug: "anti-stress",
    title: "Anti Stress",
    shortDescription:
      "Bộ sưu tập các mini-game đơn giản và thỏa mãn, thiết kế để giải tỏa căng thẳng.",
    fullDescription:
      "Anti Stress là một game mobile casual mang đến nhiều mini-game tương tác và đồ chơi giải trí giúp thư giãn, gồm 2 mini-game (Memory Flip & Match, Match-3) và 6 món đồ chơi (vẽ, ném vật lý, bóng cảm biến gia tốc, vuốt để hiện ảnh,...). Được xây dựng theo kiến trúc Manager-based Singleton kết hợp Addressables và cấu hình ScriptableObject để có thiết kế module hóa, tối ưu cho mobile. Điểm nổi bật kỹ thuật: một State Machine trung tâm (GameManager) điều phối luồng Menu ↔ InGame ↔ InToy; Addressables để load/unload prefab động nhằm giảm RAM; hợp đồng interface-driven (IEnvironmentStart) cho phép thêm game/đồ chơi mới mà không đụng tới hệ thống lõi; các config ScriptableObject (layout, âm thanh, môi trường) cho phép tinh chỉnh data-driven mà không cần sửa code. Design pattern áp dụng: Singleton, State Machine, Template Method và Strategy.",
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
    duration: "2025 - 2026",
    links: [
      { label: "GitHub", url: "https://github.com/dat23052004/Antistress" },
    ],
    featured: false,
    order: 2,
  },
  {
    slug: "pixel-adventure",
    title: "Pixel Adventure",
    shortDescription:
      "Game platformer pixel-art 2D với khám phá, kẻ địch và lối chơi cổ điển.",
    fullDescription:
      "Pixel Adventure là một game platformer 2D phong cách retro lấy cảm hứng từ các tựa game kinh điển. Người chơi điều khiển một nhà thám hiểm dũng cảm vượt qua các màn chơi được thiết kế thủ công, đầy bẫy, kẻ địch và những bí mật ẩn giấu. Game có cơ chế di chuyển mượt mà gồm nhảy, trượt tường và combo tấn công, cùng đồ họa pixel-perfect và thiết kế âm thanh hoài niệm.",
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
    featured: false,
    order: 3,
  },
  {
    slug: "move-stop-move",
    title: "Move Stop Move",
    shortDescription:
      "Game arcade dựa trên canh thời gian — chỉ được di chuyển vào đúng thời điểm.",
    fullDescription:
      "Move Stop Move là một game arcade nhịp độ nhanh, thử thách người chơi di chuyển một cách chiến thuật để né tránh bị phát hiện hoặc va chạm vật cản. Cơ chế cốt lõi xoay quanh canh thời gian — người chơi chỉ được di chuyển trong những khoảnh khắc an toàn và phải dừng lại ngay khi nguy hiểm xuất hiện. Game kiểm tra phản xạ, độ chính xác và khả năng ra quyết định dưới áp lực.",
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
    duration: "2024 - 2025",
    links: [
      { label: "GitHub", url: "https://github.com/dat23052004/MoveStopMove1" },
    ],
    featured: false,
    order: 4,
  },
  {
    slug: "du-an-5",
    title: "Dự án mới #5",
    shortDescription: "Nội dung đang được cập nhật — sớm ra mắt.",
    fullDescription:
      "Dự án này đang trong quá trình hoàn thiện. Mô tả chi tiết, video demo và hình ảnh sẽ sớm được cập nhật.",
    thumbnailUrl: "",
    images: [],
    youtubeVideoId: null,
    techStack: ["Unity", "C#"],
    role: "Solo Developer",
    duration: "2026",
    links: [],
    featured: false,
    order: 5,
    comingSoon: true,
  },
  {
    slug: "du-an-6",
    title: "Dự án mới #6",
    shortDescription: "Nội dung đang được cập nhật — sớm ra mắt.",
    fullDescription:
      "Dự án này đang trong quá trình hoàn thiện. Mô tả chi tiết, video demo và hình ảnh sẽ sớm được cập nhật.",
    thumbnailUrl: "",
    images: [],
    youtubeVideoId: null,
    techStack: ["Unity", "C#"],
    role: "Solo Developer",
    duration: "2026",
    links: [],
    featured: false,
    order: 6,
    comingSoon: true,
  },
];
