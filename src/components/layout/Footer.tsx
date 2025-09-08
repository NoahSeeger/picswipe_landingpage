export default function Footer() {
  return (
    <footer className="border-t border-gray-200 py-8 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-center gap-8 mb-6 text-sm text-gray-600">
          <a href="#" className="hover:text-gray-900 transition-colors">Blog</a>
          <a href="#" className="hover:text-gray-900 transition-colors">Privacy</a>
          <a href="#" className="hover:text-gray-900 transition-colors">Terms</a>
          <a href="#" className="hover:text-gray-900 transition-colors">Contact</a>
          <a href="#" className="hover:text-gray-900 transition-colors">FAQ</a>
        </div>
        <div className="text-center text-sm text-gray-500">
          © 2025 brainrot. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
