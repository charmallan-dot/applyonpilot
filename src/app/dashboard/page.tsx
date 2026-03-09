'use client';

import Link from 'next/link';
import CareerScore from '@/components/CareerScore';
import SkillBadge from '@/components/SkillBadge';
import JobCard from '@/components/JobCard';

const mockSkills = [
  { name: 'TypeScript', matched: true },
  { name: 'React', matched: true },
  { name: 'Python', matched: true },
  { name: 'AWS', matched: false },
  { name: 'Docker', matched: false },
  { name: 'SQL', matched: true },
  { name: 'GraphQL', matched: false },
  { name: 'Node.js', matched: true },
];

const mockJobs = [
  { title: 'Senior Frontend Engineer', company: 'TechCorp', location: 'Remote', matchScore: 92, tags: ['React', 'TypeScript', 'Next.js'] },
  { title: 'Full Stack Developer', company: 'StartupXYZ', location: 'London', matchScore: 78, tags: ['Node.js', 'React', 'PostgreSQL'] },
  { title: 'Cloud Engineer', company: 'CloudInc', location: 'Berlin', matchScore: 54, tags: ['AWS', 'Docker', 'Terraform'] },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50">
      <nav className="flex items-center justify-between px-6 md:px-12 py-4 bg-white/80 backdrop-blur border-b border-gray-100">
        <Link href="/" className="text-xl font-bold text-indigo-700">ApplyOnPilot</Link>
        <div className="flex gap-4 text-sm font-medium">
          <Link href="/upload" className="text-gray-600 hover:text-indigo-600">Upload</Link>
          <Link href="/jobs" className="text-gray-600 hover:text-indigo-600">Jobs</Link>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Your Dashboard</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Career Score */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-8 flex flex-col items-center relative">
            <h2 className="text-lg font-semibold text-gray-700 mb-6">Career Score</h2>
            <CareerScore score={74} />
          </div>

          {/* Skills */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-8 lg:col-span-2">
            <h2 className="text-lg font-semibold text-gray-700 mb-4">Skills Analysis</h2>
            <div className="mb-4">
              <p className="text-sm text-gray-500 mb-2">Matched Skills</p>
              <div className="flex flex-wrap">
                {mockSkills.filter(s => s.matched).map(s => (
                  <SkillBadge key={s.name} name={s.name} matched />
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-2">Skills to Develop</p>
              <div className="flex flex-wrap">
                {mockSkills.filter(s => !s.matched).map(s => (
                  <SkillBadge key={s.name} name={s.name} matched={false} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Top Job Matches */}
        <div className="mt-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-700">Top Job Matches</h2>
            <Link href="/jobs" className="text-indigo-600 text-sm font-medium hover:underline">View all →</Link>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {mockJobs.map((job) => (
              <JobCard key={job.title} {...job} />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
