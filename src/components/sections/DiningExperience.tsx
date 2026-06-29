import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { RevealText } from '../ui/RevealText';
import { IMAGES } from '../../constants/hotelData';

interface DiningExperienceProps {
  onInquiryClick: () => void;
}

export const DiningExperience = ({ onInquiryClick }: DiningExperienceProps) => {
  return (
    <section id="restaurant" className="bg-[#121212] py-24 md:py-48 text-white scroll-mt-20">
      <div className="max-w-[1400px] mx-auto px-6 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Text Content */}
          <div>
            <RevealText>
              <p className="text-[#C5A880] text-[10px] md:text-xs tracking-[0.3em] uppercase mb-6">Culinary Artistry & Catering</p>
            </RevealText>
            <RevealText delay={0.1}>
              <h2 className="font-serif text-4xl md:text-6xl leading-[1.2] mb-8">Dining & <br/>Catering Services</h2>
            </RevealText>
            <motion.p 
              initial={{ opacity: 0 }} 
              whileInView={{ opacity: 1 }} 
              viewport={{ once: true }} 
              transition={{ delay: 0.3 }} 
              className="text-white/60 font-light leading-relaxed text-sm md:text-base max-w-md mb-10"
            >
              Experience top-tier dining and professional catering solutions. From delicious family breakfasts to large marriage catering Buffets, our experienced kitchen serves a mouth-watering array of traditional Indian and multi-cuisine preparations right here in Dewas.
            </motion.p>
            <motion.button 
              onClick={onInquiryClick}
              initial={{ opacity: 0 }} 
              whileInView={{ opacity: 1 }} 
              viewport={{ once: true }} 
              transition={{ delay: 0.5 }} 
              className="flex items-center space-x-4 group"
            >
              <span className="text-[10px] md:text-xs uppercase tracking-widest border-b border-transparent group-hover:border-[#C5A880] pb-1 transition-all">Discover Dining</span>
              <ArrowRight size={16} className="text-[#C5A880] transform group-hover:translate-x-2 transition-transform" />
            </motion.button>
          </div>

          {/* Right Column: Landscape Image & Floating Table Booking Card */}
          <div className="relative flex items-center justify-center">
             <motion.div 
               initial={{ opacity: 0, y: 30 }} 
               whileInView={{ opacity: 1, y: 0 }} 
               viewport={{ once: true }} 
               transition={{ duration: 1.2, ease: "easeOut" }}
               className="relative w-full aspect-[16/10] overflow-hidden rounded-xl border border-white/10 shadow-2xl group"
             >
               <img 
                 src={IMAGES.dining} 
                 alt="Fine Dining at Lagan Palace" 
                 className="w-full h-full object-cover transform group-hover:scale-103 transition-transform duration-1000" 
                 loading="lazy" 
               />
               {/* Dark bottom shadow */}
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

               {/* Floating Glassmorphism Dining Booking Card */}
               <div className="absolute bottom-4 left-4 right-4 backdrop-blur-md bg-black/60 border border-white/10 rounded-lg p-3 flex justify-between items-center shadow-lg pointer-events-auto">
                 <div className="flex gap-4 md:gap-6 text-left">
                   <div>
                     <span className="block text-[8px] uppercase tracking-wider text-white/40 font-medium">Dining Hours</span>
                     <span className="text-[10px] text-white font-serif uppercase tracking-widest">7 AM - 11 PM</span>
                   </div>
                   <div className="border-l border-white/10 pl-4 md:pl-6">
                     <span className="block text-[8px] uppercase tracking-wider text-white/40 font-medium">Cuisine</span>
                     <span className="text-[10px] text-white font-serif uppercase tracking-widest">Multi-Cuisine</span>
                   </div>
                 </div>
                 <button 
                   onClick={onInquiryClick}
                   className="bg-[#C5A880] hover:bg-white text-[#121212] text-[9px] uppercase tracking-widest font-semibold px-4 py-2.5 rounded transition-all duration-300 shadow-md"
                 >
                   Book Table
                 </button>
               </div>
             </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
