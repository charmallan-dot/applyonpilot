interface SkillBadgeProps {
  name: string;
  matched: boolean;
}

export default function SkillBadge({ name, matched }: SkillBadgeProps) {
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium mr-2 mb-2 ${
      matched
        ? 'bg-green-100 text-green-800 border border-green-200'
        : 'bg-red-100 text-red-800 border border-red-200'
    }`}>
      {matched ? '✓' : '✗'} {name}
    </span>
  );
}
