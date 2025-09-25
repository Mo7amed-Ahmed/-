export default function Qualities() {
  return (
    <section aria-labelledby="qualities" className="py-20 bg-white dark:bg-neutral-900">
      <div className="container mx-auto px-8">
        <h2 id="qualities" className="text-4xl md:text-5xl font-bold text-center mb-16 text-neutral-900 dark:text-white">
          Our Qualities
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto">
          <div className="text-center group animate-fadeInUp">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-xl group-hover:shadow-2xl transition-all duration-500">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-12 w-12 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-4 text-neutral-900 dark:text-white">Safe</h3>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Our products are secure and private out-of-the-box
            </p>
          </div>

          <div className="text-center group animate-fadeInUp" style={{animationDelay: '0.2s'}}>
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center shadow-xl group-hover:shadow-2xl transition-all duration-500">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-12 w-12 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-4 text-neutral-900 dark:text-white">Efficient</h3>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Feel good about your wallet and the environment
            </p>
          </div>

          <div className="text-center group animate-fadeInUp" style={{animationDelay: '0.4s'}}>
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center shadow-xl group-hover:shadow-2xl transition-all duration-500">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-12 w-12 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-4 text-neutral-900 dark:text-white">Proven</h3>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Leading the Smart Home world for 10 years
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
