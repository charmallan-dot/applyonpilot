interface JobCardProps {
  title: string;
  company: string;
  location: string;
  matchScore: number;
  tags: string[];
}

export default function JobCard({ title, company, location, matchScore, tags }: JobCardProps) {
  const scoreColor = matchScore >= 80 ? 'text-green-600 bg-green-50' :
                     matchScore >= 60 ? 'text-yellow-600 bg-yellow-50' :
                     'text-red-600 bg-red-50';

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          <p className="text-indigo-600 font-medium">{company}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-sm font-bold ${scoreColor}`}>
          {matchScore}%
        </span>
      </div>
      <p className="text-sm text-gray-500 mb-3">📍 {location}</p>
      <div className="flex flex-wrap gap-1">
        {tags.map((tag) => (
          <span key={tag} className="px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded text-xs font-medium">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
