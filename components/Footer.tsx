export default function Footer() {
  return (
    <footer className="border-t border-card-border py-8">
      <div className="mx-auto max-w-6xl px-6 text-center text-sm text-muted">
        <p>&copy; {new Date().getFullYear()} Portfolio. Built with Next.js & Tailwind CSS.</p>
      </div>
    </footer>
  );
}
