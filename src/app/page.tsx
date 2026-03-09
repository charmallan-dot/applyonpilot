import Link from 'next/link';

const features = [
  { icon: '📄', title: 'Smart CV Parsing', desc: 'Upload your CV and we extract skills, experience, and qualifications automatically.' },
  { icon: '🎯', title: 'Job Matching', desc: 'Get matched with jobs based on your skills and career goals with AI-powered scoring.' },
  { icon: '📊', title: 'Career Score', desc: 'See how your profile stacks up with a comprehensive 0-100 career readiness score.' },
  { icon: '🧠', title: 'Skill Gap Analysis', desc: 'Identify missing skills and get course recommendations to level up.' },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 md:px-12 py-4 bg-white/80 backdrop-blur border-b border-gray-100">
        <span className="text-xl font-bold text-indigo-700">ApplyOnPilot</span>
        <div className="flex gap-4 text-sm font-medium">
          <Link href="/dashboard" className="text-gray-600 hover:text-indigo-600">Dashboard</Link>
          <Link href="/jobs" className="text-gray-600 hover:text-indigo-600">Jobs</Link>
          <Link href="/upload" className="px-4 py-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Upload CV</Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-4xl mx-auto text-center px-6 pt-24 pb-16">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
          Your Career on <span className="text-indigo-600">Autopilot</span>
        </h1>
        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
          Upload your CV, get instant career insights, skill gap analysis, and matched job opportunities — all powered by AI.
        </p>
        <Link
          href="/upload"
          className="inline-block px-8 py-4 bg-indigo-600 text-white text-lg font-semibold rounded-xl hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all hover:scale-105"
        >
          Upload Your CV →
        </Link>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-2 gap-6">
          {features.map((f) => (
            <div key={f.title} className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-gray-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
