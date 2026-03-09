interface CareerScoreProps {
  score: number;
}

export default function CareerScore({ score }: CareerScoreProps) {
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 80 ? '#22c55e' : score >= 60 ? '#eab308' : '#ef4444';

  return (
    <div className="flex flex-col items-center">
      <svg width="180" height="180" className="-rotate-90">
        <circle cx="90" cy="90" r={radius} stroke="#e5e7eb" strokeWidth="12" fill="none" />
        <circle
          cx="90" cy="90" r={radius}
          stroke={color}
          strokeWidth="12"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-1000"
        />
      </svg>
      <div className="absolute mt-14 text-center">
        <span className="text-4xl font-bold text-gray-900">{score}</span>
        <p className="text-sm text-gray-500">Career Score</p>
      </div>
    </div>
  );
}
