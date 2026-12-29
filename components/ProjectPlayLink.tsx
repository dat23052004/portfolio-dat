interface ProjectPlayLinkProps {
  href: string;
  label?: string;
}

export default function ProjectPlayLink({ href, label = "Chơi trên itch.io" }: ProjectPlayLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="btn primary gap-2"
    >
      {label}
      <svg aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18 18 6M6 6h12v12" />
      </svg>
    </a>
  );
}
