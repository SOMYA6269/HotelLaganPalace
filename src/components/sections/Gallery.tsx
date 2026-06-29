import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { IMAGES } from '../../constants/hotelData';

const CATEGORIES = [
  "All",
  "Hotel Exterior",
  "Reception",
  "Lobby",
  "Standard Room",
  "Deluxe Room",
  "Family Room",
  "Dining",
  "Banquet Hall",
  "Nearby Attractions"
];

const GALLERY_ITEMS = [
  { url: IMAGES.hero, category: "Hotel Exterior", title: "Hotel Front Facade" },
  { url: IMAGES.parking, category: "Hotel Exterior", title: "Secure On-Site Parking" },
  { url: IMAGES.lobby, category: "Reception", title: "Premium Front Desk" },
  { url: IMAGES.lobby, category: "Lobby", title: "Lounge Seating Area" },
  { url: IMAGES.roomStandard, category: "Standard Room", title: "Standard Double Bed" },
  { url: IMAGES.room4, category: "Standard Room", title: "Standard Room Interiors" },
  { url: IMAGES.roomDeluxe, category: "Deluxe Room", title: "Premium Deluxe AC Room" },
  { url: IMAGES.wholeRoom, category: "Deluxe Room", title: "Deluxe Cozy Setup" },
  { url: IMAGES.roomFamily, category: "Family Room", title: "Royal Family AC Suite" },
  { url: IMAGES.dining, category: "Dining", title: "Catering Setup & Dining" },
  { url: IMAGES.banquet, category: "Banquet Hall", title: "Banquet Wedding Hall Decor" },
  { url: IMAGES.culture, category: "Nearby Attractions", title: "Spiritual & Transit Access" }
];

export const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = activeCategory === "All" 
    ? GALLERY_ITEMS 
    : GALLERY_ITEMS.filter(item => item.category === activeCategory);

  const handlePrev = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex(lightboxIndex === 0 ? filteredItems.length - 1 : lightboxIndex - 1);
  };

  const handleNext = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex(lightboxIndex === filteredItems.length - 1 ? 0 : lightboxIndex + 1);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'Escape') {
        setLightboxIndex(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems]);

  return (
    <section id="gallery" className="bg-[#121212] py-24 md:py-32 text-white scroll-mt-20">
      <div className="px-6 md:px-16 mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <p className="text-[#C5A880] text-[10px] md:text-xs tracking-[0.3em] uppercase mb-4">Visual Narrative</p>
          <h2 className="font-serif text-3xl md:text-5xl">Photo Gallery</h2>
        </div>

        {/* Categories Tabs */}
        <div className="flex flex-wrap gap-2 max-w-full overflow-x-auto hide-scrollbar pb-2">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => { setActiveCategory(cat); setLightboxIndex(null); }}
              className={`text-[9px] md:text-[10px] uppercase tracking-widest px-4 py-2 border transition-all duration-300 rounded-sm whitespace-nowrap ${activeCategory === cat ? 'bg-[#C5A880] border-[#C5A880] text-[#121212]' : 'border-white/10 text-white/60 hover:border-white/40'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Masonry Layout columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 */}
      <div className="px-6 md:px-16 columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, idx) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              key={`${item.url}-${idx}`}
              onClick={() => setLightboxIndex(idx)}
              className="break-inside-avoid relative overflow-hidden border border-white/5 rounded-sm cursor-pointer group inline-block w-full"
            >
              {/* Image with lazy loading and luxury zoom hover */}
              <img 
                src={item.url} 
                alt={`${item.category} - ${item.title}`} 
                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <span className="text-[#C5A880] text-[8px] uppercase tracking-widest mb-1">{item.category}</span>
                <h4 className="text-white font-serif text-sm font-medium mb-3">{item.title}</h4>
                <span className="text-[9px] uppercase tracking-[0.2em] text-[#C5A880] border-b border-[#C5A880]/30 w-fit pb-1">
                  View Fullscreen
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxIndex(null)}
              className="absolute inset-0 bg-black/95 backdrop-blur-sm"
            />

            {/* Lightbox Content Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative max-w-5xl w-full aspect-[4/3] md:aspect-video z-10 flex items-center justify-center"
            >
              {/* Close Button */}
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute top-[-45px] right-0 text-white hover:text-[#C5A880] transition-colors"
                aria-label="Close Lightbox"
              >
                <X size={30} strokeWidth={1.5} />
              </button>

              {/* Prev Arrow */}
              <button
                onClick={handlePrev}
                className="absolute left-[-20px] md:left-[-60px] text-white hover:text-[#C5A880] transition-colors bg-black/30 p-2 rounded-full"
                aria-label="Previous Image"
              >
                <ChevronLeft size={36} strokeWidth={1.5} />
              </button>

              {/* Main Image */}
              <img
                src={filteredItems[lightboxIndex].url}
                alt={filteredItems[lightboxIndex].title}
                className="w-full h-full object-contain max-h-[80vh] border border-white/10"
              />

              {/* Next Arrow */}
              <button
                onClick={handleNext}
                className="absolute right-[-20px] md:right-[-60px] text-white hover:text-[#C5A880] transition-colors bg-black/30 p-2 rounded-full"
                aria-label="Next Image"
              >
                <ChevronRight size={36} strokeWidth={1.5} />
              </button>

              {/* Image Category & Title Label */}
              <div className="absolute bottom-[-50px] left-0 text-left">
                <span className="block text-[8px] uppercase tracking-widest text-[#C5A880]/70 mb-1">
                  {filteredItems[lightboxIndex].category}
                </span>
                <h4 className="text-white font-serif text-sm">
                  {filteredItems[lightboxIndex].title} ({lightboxIndex + 1} / {filteredItems.length})
                </h4>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

