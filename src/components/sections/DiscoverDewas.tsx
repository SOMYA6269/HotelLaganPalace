import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { IMAGES } from '../../constants/hotelData';

export const DiscoverDewas = () => {
  return (
    <section className="relative h-[80vh] md:h-screen bg-[#121212] overflow-hidden flex items-center justify-center">
       <div className="absolute inset-0 w-full h-full opacity-40 mix-blend-luminosity">
         <img src={IMAGES.culture} alt="Dewas Heritage" className="w-full h-full object-cover" loading="lazy" />
       </div>
       <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-black/50 to-[#121212]" />
       
       <div className="relative z-10 text-center max-w-4xl px-6 md:px-8">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} 
            whileInView={{ opacity: 1, scale: 1 }} 
            viewport={{ once: true }} 
            transition={{ duration: 1 }}
          >
            <MapPin className="mx-auto text-[#C5A880] mb-8" size={32} strokeWidth={1} />
            <h2 className="font-serif text-4xl md:text-7xl text-white mb-8 leading-tight">The Heartbeat <br className="md:hidden"/>of Dewas</h2>
            <p className="text-white/70 text-sm md:text-xl font-light leading-relaxed mb-12 max-w-2xl mx-auto">
              Positioned perfectly. A mere 2 to 4-minute walk from Dewas Junction Railway Station, and moments away from the spiritual resonance of the Chamunda Mata Temple atop the scenic Dewas Tekri. Located only 43 km from Devi Ahilyabai Holkar Airport, Indore, our location provides easy transit and direct connectivity to both Indore and Ujjain.
            </p>
            <button className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-[#C5A880] border-b border-[#C5A880] pb-2 hover:text-white hover:border-white transition-colors">
              View Location Map
            </button>
          </motion.div>
       </div>
    </section>
  );
};
