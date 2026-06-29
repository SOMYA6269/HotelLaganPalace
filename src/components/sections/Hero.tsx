import { motion, useScroll, useTransform } from 'framer-motion';
import { HOTEL, IMAGES } from '../../constants/hotelData';

interface HeroProps {
  onBookClick: () => void;
}

export const Hero = ({ onBookClick }: HeroProps) => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 400]);
  const opacity = useTransform(scrollY, [0, 600], [1, 0]);

  return (
    <section className="relative h-[100svh] overflow-hidden bg-black flex items-center justify-center">
      {/* Background with Dark Overlay */}
      <motion.div style={{ y, opacity }} className="absolute inset-0 w-full h-full">
        <img 
          src={IMAGES.hero} 
          alt="Hotel Lagan Palace Façade" 
          className="w-full h-full object-cover opacity-60 animate-slow-zoom" 
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-[#121212]" />
      </motion.div>

      {/* Perfectly Centered Content with minimal top padding on small screens */}
      <div className="relative z-10 w-full flex flex-col items-center justify-center text-center px-4 pt-6 md:pt-0">
        <motion.p 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 3.5, duration: 1 }}
          className="text-[#C5A880] text-[10px] md:text-xs tracking-[0.4em] uppercase mb-4 md:mb-6"
        >
          {HOTEL.tagline}
        </motion.p>
        <div className="overflow-hidden mb-6 md:mb-8">
          <motion.h1 
            initial={{ y: "100%" }} 
            animate={{ y: 0 }} 
            transition={{ delay: 3.8, duration: 1.2, ease: [0.77, 0, 0.175, 1] }}
            className="text-white font-serif text-3xl sm:text-4xl md:text-7xl lg:text-[8rem] xl:text-[9rem] tracking-wider leading-[1.1] md:leading-none uppercase"
          >
            LAGAN<br />PALACE
          </motion.h1>
        </div>
        
        {/* Book Now Hero CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 4.2, duration: 1 }}
        >
          <button 
            onClick={onBookClick}
            className="px-6 py-3.5 md:px-8 md:py-4 bg-[#C5A880] hover:bg-white text-[#121212] text-[10px] md:text-xs uppercase tracking-[0.2em] font-medium transition-colors duration-500 rounded-sm shadow-xl"
          >
            Book Your Stay
          </button>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        transition={{ delay: 4.5 }}
        className="absolute bottom-16 md:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
      >
        <span className="text-white/50 text-[9px] tracking-[0.3em] uppercase mb-2">Scroll</span>
        <div className="w-[1px] h-10 md:h-16 bg-white/20 overflow-hidden">
          <motion.div 
            animate={{ y: [0, 64] }} 
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }} 
            className="w-full h-1/2 bg-[#C5A880]" 
          />
        </div>
      </motion.div>
    </section>
  );
};
