import useScrollAnimation from "../hooks/useScrollAnimation";

export default function Header() {
  const [heroRef, heroVisible] = useScrollAnimation();
  const [imageRef, imageVisible] = useScrollAnimation({ threshold: 0.3 });
  const [textRef, textVisible] = useScrollAnimation({ threshold: 0.2 });
  return (
    <header className="relative pt-16 md:pt-24 lg:pt-48 overflow-hidden bg-gradient-to-br from-amber-400 via-amber-500 to-orange-600">
      <div className="container mx-auto px-8 py-16 text-center">
        <div className="max-w-4xl mx-auto">
          <div 
            ref={heroRef}
            className={`mb-20 transition-all duration-1000 ${
              heroVisible 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 -translate-y-10'
            }`}
          >
            <button className="button-shape bg-neutral-950 text-white px-6 py-6 text-lg font-semibold hover:bg-neutral-800 transition-all duration-300 hover:scale-105">
              Download the App
            </button>
          </div>

          <div className="space-y-12">
            <div 
              ref={imageRef}
              className={`relative w-full transition-all duration-1200 ${
                imageVisible 
                  ? 'opacity-100 scale-100' 
                  : 'opacity-0 scale-95'
              }`}
            >
              {/* Background art/decoration */}
              <div className="absolute inset-0 -z-10">
                <div className="w-full h-full bg-gradient-to-r from-purple-200 via-pink-200 to-blue-200 opacity-30 rounded-3xl"></div>
                <div className="absolute top-4 left-4 w-16 h-16 bg-yellow-300 rounded-full opacity-60 animate-pulse"></div>
                <div className="absolute top-8 right-8 w-12 h-12 bg-green-300 rounded-full opacity-50 animate-bounce"></div>
                <div className="absolute bottom-6 left-8 w-20 h-20 bg-blue-300 rounded-full opacity-40 animate-pulse delay-1000"></div>
                <div className="absolute bottom-4 right-6 w-14 h-14 bg-pink-300 rounded-full opacity-55 animate-bounce delay-500"></div>
                {/* Geometric shapes */}
                <div className="absolute top-1/4 left-1/4 w-8 h-8 bg-orange-300 transform rotate-45 opacity-45 animate-spin-slow"></div>
                <div className="absolute top-3/4 right-1/4 w-6 h-6 bg-indigo-300 transform rotate-12 opacity-50 animate-pulse delay-700"></div>
              </div>

              <img
                src="/couch (1).png"
                className="w-full h-auto scale-120 animate-slideInLeft transform hover:scale-125 transition-transform duration-500 relative z-5"
                alt="Smart Home Setup"
              />
              <img
                src="/app.svg"
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 md:w-32 lg:w-60 animate-scaleIn hover:scale-110 transition-all duration-500 drop-shadow-2xl z-10"
                alt="Smart Home App"
              />
            </div>

            <div 
              ref={textRef}
              className={`text-center transition-all duration-1000 ${
                textVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-10'
              }`}
            >
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-neutral-900 mb-6 leading-tight">
                Smart Home
                <span className="block text-4xl md:text-5xl lg:text-6xl">
                  Made Simple
                </span>
              </h1>
              <p className="text-xl text-neutral-800 mb-8 leading-relaxed max-w-3xl mx-auto">
                Transform your house into an intelligent home with our
                cutting-edge automation solutions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
