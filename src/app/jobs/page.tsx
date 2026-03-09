'use client';

import { useState } from 'react';
import Link from 'next/link';
import JobCard from '@/components/JobCard';

const allJobs = [
  { title: 'Senior Frontend Engineer', company: 'TechCorp', location: 'Remote', matchScore: 92, tags: ['React', 'TypeScript', 'Next.js'] },
  { title: 'Full Stack Developer', company: 'StartupXYZ', location: 'London', matchScore: 78, tags: ['Node.js', 'React', 'PostgreSQL'] },
  { title: 'Cloud Engineer', company: 'CloudInc', location: 'Berlin', matchScore: 54, tags: ['AWS', 'Docker', 'Terraform'] },
  { title: 'Backend Developer', company: 'DataFlow', location: 'Remote', matchScore: 85, tags: ['Python', 'FastAPI', 'SQL'] },
  { title: 'DevOps Engineer', company: 'ScaleUp', location: 'New York', matchScore: 42, tags: ['Kubernetes', 'CI/CD', 'AWS'] },
  { title: 'React Developer', company: 'PixelPerfect', location: 'Remote', matchScore: 95, tags: ['React', 'TypeScript', 'Tailwind'] },
  { title: 'Data Analyst', company: 'Insightful', location: 'London', matchScore: 61, tags: ['SQL', 'Python', 'Tableau'] },
  { title: 'Mobile Developer', company: 'AppWorks', location: 'Berlin', matchScore: 38, tags: ['React Native', 'Swift', 'Kotlin'] },
];

const locations = ['All', 'Remote', 'London', 'Berlin', 'New York'];

export default function JobsPage() {
  const [locationFilter, setLocationFilter] = useState('All');
  const [minMatch, setMinMatch] = useState(0);

  const filtered = allJobs
    .filter(j => locationFilter === 'All' || j.location === locationFilter)
    .filter(j => j.matchScore >= minMatch)
    .sort((a, b) => b.matchScore - a.matchScore);

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50">
      <nav className="flex items-center justify-between px-6 md:px-12 py-4 bg-white/80 backdrop-blur border-b border-gray-100">
        <Link href="/" className="text-xl font-bold text-indigo-700">ApplyOnPilot</Link>
        <div className="flex gap-4 text-sm font-medium">
          <Link href="/dashboard" className="text-gray-600 hover:text-indigo-600">Dashboard</Link>
          <Link href="/upload" className="text-gray-600 hover:text-indigo-600">Upload</Link>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Job Opportunities</h1>

        {/* Filters */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 mb-8 flex flex-wrap gap-6 items-end">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
            <select
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {locations.map(l => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Min Match: {minMatch}%</label>
            <input
              type="range"
              min={0}
              max={100}
              value={minMatch}
              onChange={(e) => setMinMatch(Number(e.target.value))}
              className="w-48 accent-indigo-600"
            />
          </div>
          <p className="text-sm text-gray-500">{filtered.length} jobs found</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((job) => (
            <JobCard key={job.title} {...job} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-gray-500">
            <p className="text-4xl mb-4">🔍</p>
            <p>No jobs match your filters. Try adjusting your criteria.</p>
          </div>
        )}
      </div>
    </main>
  );
}
