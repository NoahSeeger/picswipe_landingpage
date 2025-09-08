export default function Footer() {
  return (
    <footer className="border-t border-gray-200 py-8 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-center gap-8 mb-6 text-sm text-gray-600">
          <a href="#" className="hover:text-gray-900 transition-colors">Blog</a>
          <a href="https://www.termsfeed.com/live/a5c17f93-f7da-4bdc-a698-11c51e15600c" className="hover:text-gray-900 transition-colors">Privacy</a>
          <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" className="hover:text-gray-900 transition-colors">Terms</a>
          <a href="mailto:noahseeger@outlook.de?subject=PicSwipe Contact" className="hover:text-gray-900 transition-colors">Contact</a>
          <a href="#faq" className="hover:text-gray-900 transition-colors">FAQ</a>
        </div>
                  <div className="text-center text-sm text-gray-500">
            © 2025 PicSwipe. All rights reserved.
          </div>
          <div className="text-center text-xs text-gray-400 mt-2">
            Inspired by yoniman / brainrot
          </div>
      </div>
    </footer>
  );
}
