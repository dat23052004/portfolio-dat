export type Project = {
  cardLayout?: "wide";
  imageLayout: "landscape" | "portrait-grid";
  images: { src: string; alt: string }[];
  engineering: {title: string; text: string}[];
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  thumbnailUrl: string;
  youtubeVideoId: string | null;
  trailerUrl?: string;
  trailerCaptions?: string;
  showcase?: {
    src: string;
    poster: string;
    captions?: string;
    defaultCaptions?: boolean;
    chapters?: { start: number; label: string }[];
  };
  playUrl?: string;
  playLabel?: string;
  techStack: string[];
  role: string;
  duration: string;
  links: { label: string; url: string }[];
  featured: boolean;
  order: number;
  /** Dự án đang cập nhật — chưa có video/hình ảnh thật */
  comingSoon?: boolean;
};

export interface Skill {
  category: string;
  items: string[];
}

export interface SocialLink {
  platform: string;
  url: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  bio: string;
  email: string;
  socialLinks: SocialLink[];
  resumeUrl: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string[];
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
  details?: string;
}