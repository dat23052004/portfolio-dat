interface SkillBadgeProps {
  label: string;
}

export default function SkillBadge({ label }: SkillBadgeProps) {
  return (
    <span className="rounded-md border border-accent-1/30 bg-accent-1/5 px-3 py-1 font-mono text-sm text-accent-1">
      {label}
    </span>
  );
}
