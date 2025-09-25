import { useState } from "react";
import useScrollAnimation from "../hooks/useScrollAnimation";

export default function Gallery() {
  const [currentCategory, setCurrentCategory] = useState("all");
  const [titleRef, titleVisible] = useScrollAnimation();
  const [gridRef, gridVisible] = useScrollAnimation({ threshold: 0.2 });

  const images = [
    {
      id: 1,
      src: "/mahrous-houses-GHX68AmE1gQ-unsplash.jpg",
      title: "Smart Living Room",
      category: "living",
      description: "Intelligent lighting system with voice control",
    },
    {
      id: 2,
      src: "/allen-boguslavsky-vkU1oTU1d2Q-unsplash.jpg",
      title: "Modern Kitchen",
      category: "kitchen",
      description: "Connected smart kitchen appliances",
    },
    {
      id: 3,
      src: "/naomi-hebert-MP0bgaS_d1c-unsplash.jpg",
      title: "Comfortable Bedroom",
      category: "bedroom",
      description: "Smart lighting and climate control",
    },
    {
      id: 4,
      src: "/antonio-araujo-NxMuc8XaLZU-unsplash.jpg",
      title: "Modern Bathroom",
      category: "bathroom",
      description: "Smart mirrors and automatic lighting",
    },
    {
      id: 5,
      src: "/jared-rice-PibraWHb4h8-unsplash.jpg",
      title: "Home Office",
      category: "office",
      description: "Smart and comfortable work environment",
    },
    {
      id: 6,
      src: "/collov-home-design-UUsQk_9bdR8-unsplash.jpg",
      title: "Smart Garden",
      category: "garden",
      description: "Automatic irrigation and outdoor lighting",
    },
    {
      id: 7,
      src: "/quang-nguyen-vinh-qxaQ3hL16io-unsplash.jpg",
      title: "Family Room",
      category: "living",
      description: "Integrated entertainment system",
    },
    {
      id: 8,
      src: "/parej-richard-pOgtnjelTB8-unsplash.jpg",
      title: "Elegant Entrance",
      category: "entrance",
      description: "Smart security and welcome system",
    },
  ];

  const categories = [
    { id: "all", name: "All", icon: "🏠" },
    { id: "living", name: "Living Rooms", icon: "🛋️" },
    { id: "kitchen", name: "Kitchens", icon: "🍳" },
    { id: "bedroom", name: "Bedrooms", icon: "🛏️" },
    { id: "bathroom", name: "Bathrooms", icon: "🚿" },
    { id: "office", name: "Offices", icon: "💼" },
    { id: "garden", name: "Gardens", icon: "🌱" },
    { id: "entrance", name: "Entrances", icon: "🚪" },
  ];

  const filteredImages =
    currentCategory === "all"
      ? images
      : images.filter((img) => img.category === currentCategory);

  return (
    <section
      id="gallery"
      className="py-20 bg-gradient-to-br from-neutral-50 to-amber-50"
    >
      <div className="container mx-auto px-8">
        <div 
          ref={titleRef}
          className={`text-center mb-16 transition-all duration-1000 ${
            titleVisible 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
            Project Gallery
          </h2>
          <p className="text-xl text-neutral-700 max-w-3xl mx-auto">
            Discover how we transformed our clients' homes into smart and
            comfortable spaces
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setCurrentCategory(category.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 flex items-center gap-2 ${
                currentCategory === category.id
                  ? "bg-amber-400 text-white shadow-lg scale-105"
                  : "bg-white text-neutral-700 hover:bg-amber-100 shadow-md"
              }`}
            >
              <span>{category.icon}</span>
              <span>{category.name}</span>
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <div 
          ref={gridRef}
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 transition-all duration-1000 ${
            gridVisible 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-20'
          }`}
        >
          {filteredImages.map((image, index) => (
            <div
              key={image.id}
              className={`group card-shape bg-white overflow-hidden transform transition-all duration-700 hover:scale-105 hover:shadow-xl ${
                gridVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-10'
              }`}
              style={{
                transitionDelay: gridVisible ? `${index * 100}ms` : '0ms'
              }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                  onError={(e) => {
                    e.target.src =
                      "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xMjUgNzVIMTc1VjEyNUgxMjVWNzVaIiBzdHJva2U9IiM5Q0EzQUYiIHN0cm9rZS13aWR0aD0iMiIgZmlsbD0ibm9uZSIvPgo8Y2lyY2xlIGN4PSIxNDAiIGN5PSI5MCIgcj0iNSIgZmlsbD0iIzlDQTNBRiIvPgo8cGF0aCBkPSJNMTMwIDExMEwxNDAgMTAwTDE2MCAxMjBIMTMwVjExMFoiIGZpbGw9IiM5Q0EzQUYiLz4KPC9zdmc+";
                  }}
                />
                {/* Overlay with info */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent p-4">
                  <h3 className="text-white font-bold text-lg mb-1">
                    {image.title}
                  </h3>
                  <p className="text-white/90 text-sm">{image.description}</p>
                </div>
              </div>

              <div className="p-4">
                <h3 className="font-bold text-neutral-900 mb-2">
                  {image.title}
                </h3>
                <p className="text-neutral-600 text-sm">{image.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-amber-400 to-orange-500 p-8 rounded-2xl text-white max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">
              Want a smart home like these?
            </h3>
            <p className="mb-6 opacity-90">
              Book a free consultation with our experts to design your smart
              home
            </p>
            <button className="bg-white text-amber-500 px-8 py-3 rounded-lg font-semibold hover:bg-neutral-100 transition-colors">
              Book Free Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
