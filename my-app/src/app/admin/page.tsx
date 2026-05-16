'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import Link from 'next/link';

interface Submission {
  id: string;
  email: string;
  app_name: string;
  app_category: string;
  target_audience: string;
  main_benefit: string;
  screenshot_urls: string[];
  status: 'pending' | 'in_progress' | 'completed';
  created_at: string;
}

export default function AdminPage() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);

  useEffect(() => {
    fetchSubmissions();
  }, []);

  const fetchSubmissions = async () => {
    try {
      const supabase = createClient();
      const { data, error } = await supabase
        .from('submissions')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setSubmissions(data || []);
    } catch (error) {
      console.error('Error fetching submissions:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id: string, newStatus: 'pending' | 'in_progress' | 'completed') => {
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from('submissions')
        .update({ status: newStatus, updated_at: new Date().toISOString() })
        .eq('id', id);

      if (error) throw error;
      
      // Refresh submissions
      fetchSubmissions();
      
      // Update selected submission if it's the one being updated
      if (selectedSubmission?.id === id) {
        setSelectedSubmission({ ...selectedSubmission, status: newStatus });
      }
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Failed to update status');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'in_progress':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'completed':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/" className="flex items-center gap-3">
                <div className="w-10 h-10 bg-dark rounded-xl flex items-center justify-center">
                  <span className="text-2xl">📸</span>
                </div>
                <span className="text-xl font-black text-dark">AppShot</span>
              </Link>
              <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full">
                ADMIN
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">
                {submissions.length} total submissions
              </span>
              <button
                onClick={fetchSubmissions}
                className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50 transition"
              >
                🔄 Refresh
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-gray-600">Loading submissions...</p>
          </div>
        ) : submissions.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl">📭</span>
            </div>
            <h2 className="text-2xl font-bold text-dark mb-2">No submissions yet</h2>
            <p className="text-gray-600">Submissions will appear here when users submit their screenshots.</p>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Submissions List */}
            <div className="lg:col-span-1 space-y-3">
              <h2 className="text-lg font-bold text-dark mb-4">All Submissions</h2>
              {submissions.map((submission) => (
                <button
                  key={submission.id}
                  onClick={() => setSelectedSubmission(submission)}
                  className={`w-full text-left p-4 rounded-xl border-2 transition ${
                    selectedSubmission?.id === submission.id
                      ? 'bg-primary/5 border-primary'
                      : 'bg-white border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-bold text-dark truncate">{submission.app_name}</h3>
                    <span
                      className={`px-2 py-1 text-xs font-bold rounded-md border ${getStatusColor(
                        submission.status
                      )}`}
                    >
                      {submission.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 truncate mb-2">{submission.email}</p>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{submission.screenshot_urls.length} screenshots</span>
                    <span>{formatDate(submission.created_at)}</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Submission Details */}
            <div className="lg:col-span-2">
              {selectedSubmission ? (
                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h2 className="text-2xl font-black text-dark mb-2">
                        {selectedSubmission.app_name}
                      </h2>
                      <p className="text-gray-600">{selectedSubmission.email}</p>
                    </div>
                    <select
                      value={selectedSubmission.status}
                      onChange={(e) =>
                        updateStatus(
                          selectedSubmission.id,
                          e.target.value as 'pending' | 'in_progress' | 'completed'
                        )
                      }
                      className={`px-3 py-2 text-sm font-bold rounded-lg border ${getStatusColor(
                        selectedSubmission.status
                      )}`}
                    >
                      <option value="pending">Pending</option>
                      <option value="in_progress">In Progress</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>

                  {/* Details Grid */}
                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <h3 className="text-sm font-bold text-dark mb-2">Category</h3>
                      <p className="text-gray-600">{selectedSubmission.app_category}</p>
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-dark mb-2">Submitted</h3>
                      <p className="text-gray-600">{formatDate(selectedSubmission.created_at)}</p>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h3 className="text-sm font-bold text-dark mb-2">Target Audience</h3>
                    <p className="text-gray-600">{selectedSubmission.target_audience}</p>
                  </div>

                  <div className="mb-6">
                    <h3 className="text-sm font-bold text-dark mb-2">Main Benefit / Features</h3>
                    <p className="text-gray-600 whitespace-pre-wrap">
                      {selectedSubmission.main_benefit}
                    </p>
                  </div>

                  {/* Screenshots */}
                  <div>
                    <h3 className="text-sm font-bold text-dark mb-4">
                      Screenshots ({selectedSubmission.screenshot_urls.length})
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {selectedSubmission.screenshot_urls.map((url, index) => (
                        <a
                          key={index}
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group relative"
                        >
                          <img
                            src={url}
                            alt={`Screenshot ${index + 1}`}
                            className="w-full h-40 object-cover rounded-xl border border-gray-200 group-hover:border-primary transition"
                          />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 rounded-xl transition flex items-center justify-center">
                            <span className="text-white opacity-0 group-hover:opacity-100 transition text-sm font-bold">
                              View Full
                            </span>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-6 pt-6 border-t border-gray-200 flex gap-3">
                    <a
                      href={`mailto:${selectedSubmission.email}`}
                      className="px-4 py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition"
                    >
                      📧 Email Customer
                    </a>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(selectedSubmission.id);
                        alert('ID copied to clipboard');
                      }}
                      className="px-4 py-2 bg-gray-100 text-dark rounded-lg font-medium hover:bg-gray-200 transition"
                    >
                      📋 Copy ID
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">👈</span>
                  </div>
                  <p className="text-gray-600">Select a submission to view details</p>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}