import DownloadButtons from './DownloadButtons';

export default function CTASection() {
  return (
    <section className="text-center px-6 py-16">
      <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Ready to stop the scroll?</h2>
      <p className="text-gray-600 mb-12 text-base sm:text-lg">Join thousands reclaiming their digital wellbeing</p>

      {/* Download Buttons */}
      <DownloadButtons />
    </section>
  );
}
