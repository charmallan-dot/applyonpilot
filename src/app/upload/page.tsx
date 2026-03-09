import Link from 'next/link';
import CVUploader from '@/components/CVUploader';

export default function UploadPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50">
      <nav className="flex items-center justify-between px-6 md:px-12 py-4 bg-white/80 backdrop-blur border-b border-gray-100">
        <Link href="/" className="text-xl font-bold text-indigo-700">ApplyOnPilot</Link>
        <div className="flex gap-4 text-sm font-medium">
          <Link href="/dashboard" className="text-gray-600 hover:text-indigo-600">Dashboard</Link>
          <Link href="/jobs" className="text-gray-600 hover:text-indigo-600">Jobs</Link>
        </div>
      </nav>

      <section className="max-w-2xl mx-auto px-6 pt-16">
        <h1 className="text-3xl font-bold text-gray-900 mb-2 text-center">Upload Your CV</h1>
        <p className="text-gray-600 text-center mb-10">
          Drop your resume below and let our AI analyze your career profile.
        </p>
        <CVUploader />
      </section>
    </main>
  );
}
