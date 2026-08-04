export default function Footer() {
  return (
    <footer className="border-t border-card-border py-8">
      <div className="mx-auto max-w-6xl px-6 text-center font-mono text-xs text-muted">
        <p>
          © {new Date().getFullYear()} Đỗ Tiến Đạt · Xây dựng bằng Next.js &amp; Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
