import Link from "next/link";
import { personalInfo } from "@/data/personal";

export default function Navbar() {
  return (
    <nav aria-label="Điều hướng chính" className="fixed inset-x-0 top-0 z-50 border-b border-card-border bg-background/95 backdrop-blur">
      <div className="wrap flex h-16 items-center justify-between gap-2">
        <Link href="/" className="flex items-center gap-3 font-display text-lg font-bold" aria-label="Đỗ Tiến Đạt · Trang chủ">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="currentColor" className="text-accent-1" aria-hidden="true">
            <path fillRule="evenodd" d="M2 3H20V6H25V10H29V22H25V26H20V29H2ZM10 10V14H6V18H10V22H14V18H18V14H14V10ZM21 14V18H25V14Z"/>
          </svg>
          <span className="hidden sm:block">Đỗ Tiến Đạt</span>
        </Link>
        <div className="flex items-center gap-3 text-xs font-medium sm:gap-8 sm:text-sm">
          <Link href="/#projects">Dự án</Link>
          <Link href="/#skills">Kỹ năng</Link>
          <Link href="/#contact">Liên hệ</Link>
          <a className="rounded-lg border border-accent-1/50 px-3 py-2 text-accent-1" href={personalInfo.resumeUrl} target="_blank" rel="noopener">CV ↗</a>
        </div>
      </div>
    </nav>
  );
}
