export default function FeaturesSection() {
  return (
    <section className="text-center px-6 py-16">
      <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-16">Take back control</h2>

      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Track your usage */}
        <div className="text-center p-6 sm:p-8 border border-gray-200 rounded-2xl transition-all duration-300 hover:shadow-lg hover:scale-105 hover:bg-white cursor-pointer">
          <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-colors duration-300 hover:bg-blue-200">
            <div className="text-2xl">📊</div>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-4">Track your usage</h3>
          <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
            See exactly how much time you waste on social media
          </p>
        </div>

        {/* Set limits */}
        <div className="text-center p-6 sm:p-8 border border-gray-200 rounded-2xl transition-all duration-300 hover:shadow-lg hover:scale-105 hover:bg-white cursor-pointer">
          <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-colors duration-300 hover:bg-gray-200">
            <div className="text-2xl">⏰</div>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-4">Set limits</h3>
          <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
            Create boundaries for healthier digital habits
          </p>
        </div>

        {/* Focus mode */}
        <div className="text-center p-6 sm:p-8 border border-gray-200 rounded-2xl transition-all duration-300 hover:shadow-lg hover:scale-105 hover:bg-white cursor-pointer">
          <div className="w-16 h-16 bg-pink-100 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-colors duration-300 hover:bg-pink-200">
            <div className="text-2xl">🧠</div>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-4">Focus mode</h3>
          <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
            Block distractions when you need to concentrate
          </p>
        </div>
      </div>
    </section>
  );
}
