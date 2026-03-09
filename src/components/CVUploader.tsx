'use client';

import { useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase';

export default function CVUploader() {
  const [dragActive, setDragActive] = useState(false);
  const [status, setStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
  const [fileName, setFileName] = useState('');
  const [message, setMessage] = useState('');

  const handleFile = useCallback(async (file: File) => {
    setFileName(file.name);
    setStatus('uploading');

    try {
      let rawText = '';

      if (file.name.endsWith('.txt')) {
        rawText = await file.text();
      } else {
        rawText = `[Uploaded ${file.name} — ${(file.size / 1024).toFixed(1)} KB. Server-side parsing required for .pdf/.docx]`;
      }

      const { error } = await supabase.from('profiles').insert({
        full_name: 'New User',
        cv_raw_text: rawText,
        created_at: new Date().toISOString(),
      });

      if (error) throw error;

      setStatus('success');
      setMessage('CV uploaded successfully! Head to your dashboard to see insights.');
    } catch (err: unknown) {
      setStatus('error');
      setMessage(err instanceof Error ? err.message : 'Upload failed. Please try again.');
    }
  }, []);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const onFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      <div
        onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
        onDragLeave={() => setDragActive(false)}
        onDrop={onDrop}
        className={`border-2 border-dashed rounded-2xl p-12 text-center transition-all cursor-pointer
          ${dragActive ? 'border-indigo-500 bg-indigo-50' : 'border-gray-300 hover:border-indigo-400 hover:bg-gray-50'}`}
      >
        <div className="text-5xl mb-4">📄</div>
        <p className="text-lg font-medium text-gray-700 mb-2">
          Drag & drop your CV here
        </p>
        <p className="text-sm text-gray-500 mb-4">
          Supports .pdf, .docx, .txt
        </p>
        <label className="inline-block px-6 py-2.5 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 cursor-pointer transition-colors">
          Browse Files
          <input
            type="file"
            accept=".pdf,.docx,.txt"
            onChange={onFileSelect}
            className="hidden"
          />
        </label>
      </div>

      {status !== 'idle' && (
        <div className={`mt-6 p-4 rounded-xl text-center ${
          status === 'uploading' ? 'bg-blue-50 text-blue-700' :
          status === 'success' ? 'bg-green-50 text-green-700' :
          'bg-red-50 text-red-700'
        }`}>
          {status === 'uploading' && <p>⏳ Uploading {fileName}...</p>}
          {status === 'success' && <p>✅ {message}</p>}
          {status === 'error' && <p>❌ {message}</p>}
        </div>
      )}
    </div>
  );
}
