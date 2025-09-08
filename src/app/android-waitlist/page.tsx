import Header from '../../components/layout/Header';
import Link from 'next/link';

export default function AndroidWaitlist() {
  return (
    <div className="min-h-screen bg-[#f8f8f6]">
      <Header />

      {/* Main Content */}
      <div className="max-w-2xl mx-auto px-6 py-12 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
          Android Coming Soon!
        </h1>

        <p className="text-xl text-gray-600 mb-12 max-w-lg mx-auto">
          Picswipe is currently available on iOS. Join our waitlist to be the first to know when we launch on Android.
        </p>

        {/* Google Forms Embedding */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <iframe
            src="https://docs.google.com/forms/d/1V2wIGy_OKsIQ2-tyh-XGjpgj5ZuK24fUx4OHyEqMA40/viewform?embedded=true"
            width="100%"
            height="600"
            frameBorder="0"
            marginHeight={0}
            marginWidth={0}
            className="w-full"
          >
            Loading…
          </iframe>
        </div>

        {/* Back to Home Link */}
        <div className="mt-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <span>←</span>
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
