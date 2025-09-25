export default function HomeSection() {
  return (
    <section aria-labelledby="home" className="py-20 bg-white dark:bg-neutral-900">
      <div className="container mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="animate-fadeInUp">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-neutral-900 dark:text-white leading-tight">
              Relax, you're home!
            </h2>
            <p className="text-xl text-neutral-600 dark:text-neutral-400 mb-8 leading-relaxed">
              All our supported hardware includes traditional inputs so you can
              integrate our products into your house in a way that's best for
              everyone.
            </p>
            <div className="flex gap-4">
              <button className="button-shape bg-amber-400 text-neutral-900 px-8 py-4 text-lg font-semibold hover:bg-amber-500 transition-all duration-300 hover:scale-105">
                Sign Up
              </button>
              <button className="button-shape bg-neutral-900 text-white px-8 py-4 text-lg font-semibold hover:bg-neutral-800 transition-all duration-300 hover:scale-105">
                Download the App
              </button>
            </div>
          </div>
          <div className="animate-slideInRight">
            <img 
              src="/table.png" 
              alt="Smart Home Setup" 
              className="w-full max-w-lg mx-auto hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
