import type { PersonalInfo, Education } from "@/types";

export const personalInfo: PersonalInfo = {
  name: "Đỗ Tiến Đạt",
  title: "Unity Developer",
  bio: "Mình lập trình game 2D và 3D với Unity và C#. Mình tập trung vào điều khiển nhân vật, mô phỏng vật lý và đồng bộ gameplay giữa nhiều người chơi.",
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
    details: "GPA 3.2/4.0",
  },
  {
    institution: "HB Academy",
    degree: "Khóa đào tạo Unity",
    period: "2024",
    details: "Hoàn thành khóa học",
  },
];
