import type { PersonalInfo, Education } from "@/types";

export const personalInfo: PersonalInfo = {
  name: "Đỗ Tiến Đạt",
  title: "Unity Developer",
  tagline: "Kiến tạo trải nghiệm game sống động với Unity & C#",
  bio: [
    "Mình là một Unity Developer đam mê làm game, đang tìm kiếm cơ hội thực tập để phát triển kỹ năng trong lĩnh vực phát triển game và ứng dụng real-time.",
    "Mình có kinh nghiệm thực chiến xây dựng game 2D/3D với Unity và C#, tập trung vào gameplay programming, hệ thống UI và tối ưu hiệu năng. Mình luôn sẵn sàng học hỏi từ các đội ngũ giàu kinh nghiệm và đóng góp vào những dự án thực tế.",
  ],
  email: "dat2305204@gmail.com",
  socialLinks: [
    { platform: "GitHub", url: "https://github.com/dat23052004" },
    { platform: "Facebook", url: "https://fb.com/dat23052004" },
  ],
  resumeUrl: "/images/profile/cv.pdf",
};

export const education: Education[] = [
  {
    institution: "Đại học FPT Hà Nội",
    degree: "Kỹ thuật Phần mềm",
    period: "2022 - 2026",
    details: "Sinh viên năm 4 — GPA 3.2",
  },
  {
    institution: "HB Academy",
    degree: "Khóa đào tạo Unity",
    period: "2024",
    details: "Đã tốt nghiệp",
  },
];
