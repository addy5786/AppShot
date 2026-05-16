import Link from 'next/link';

export default function SuccessPage() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6">
      <div className="max-w-2xl text-center">
        <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-8">
          <span className="text-5xl">✅</span>
        </div>
        
        <h1 className="text-5xl font-black text-dark mb-4">
          Submission Received!
        </h1>
        
        <p className="text-xl text-gray-600 mb-8">
          Thanks for submitting your screenshots. We'll review your app and send your polished screenshot pack within <strong>90 seconds.</strong>.
        </p>

        <div className="bg-mint-light/50 border border-primary/20 rounded-2xl p-6 mb-8">
          <p className="text-dark font-bold mb-2">📧 Check your email</p>
          <p className="text-gray-600 text-sm">
            We'll notify you when your pack is ready. Check your spam folder if you don't see it.
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex items-center gap-2 px-8 py-4 bg-dark text-white rounded-full font-bold hover:bg-gray-800 transition"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}