import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { RevealText } from '../ui/RevealText';
import { AnimatedCounter } from '../ui/AnimatedCounter';
import { IMAGES } from '../../constants/hotelData';

interface SignatureHospitalityProps {
  onInquiryClick: () => void;
}

export const SignatureHospitality = ({ onInquiryClick }: SignatureHospitalityProps) => {
  return (
    <section className="py-16 md:py-36 bg-[#121212] text-white relative z-10">
      <div className="max-w-[1400px] mx-auto px-4 md:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-center">
        
        {/* Left Column: Copy & Stats */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          <RevealText delay={0}>
            <p className="text-[#C5A880] text-[10px] md:text-xs tracking-[0.3em] uppercase mb-8">The Legacy</p>
          </RevealText>
          <RevealText delay={0.1}>
            <h2 className="font-serif text-3xl md:text-6xl leading-[1.2] mb-6 md:mb-10">
              More Than <br/><span className="italic text-white/70">A Stay.</span>
            </h2>
          </RevealText>
          <div className="space-y-6 text-white/60 font-light leading-relaxed text-sm md:text-base max-w-md">
            <RevealText delay={0.2}>
              <p>Conveniently situated right next to Dewas Junction railway station, Hotel Lagan Palace is a curated experience. We have crafted a sanctuary where traditional Indian warmth meets comfortable premium hospitality.</p>
            </RevealText>
            <RevealText delay={0.3}>
              <p>With 24/7 front desk support, dedicated family accommodations, and in-house restaurant service, we tailor every interaction. From spiritual visits to the Chamunda Mata Tekri temple to hosting grand marriage functions, birthday celebrations, and corporate events, your journey in Dewas begins here.</p>
            </RevealText>
          </div>
          
          {/* Animated Statistics */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }} 
            transition={{ delay: 0.5, duration: 1 }}
            className="grid grid-cols-2 gap-8 mt-10 md:mt-16 pt-8 md:pt-12 border-t border-white/10"
          >
            <div>
              <p className="font-serif text-4xl md:text-5xl text-[#C5A880] mb-2">
                <AnimatedCounter end={4.8} /> <Star className="inline mb-2" size={20} fill="#C5A880" stroke="none" />
              </p>
              <p className="text-[10px] uppercase tracking-widest text-white/50">Guest Rating</p>
            </div>
            <div>
              <p className="font-serif text-4xl md:text-5xl text-[#C5A880] mb-2">
                <AnimatedCounter end={24} suffix="/7" />
              </p>
              <p className="text-[10px] uppercase tracking-widest text-white/50">Hospitality & Service</p>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Landscape Image & Floating Booking Card */}
        <div className="lg:col-span-6 relative mt-12 lg:mt-0 flex items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }} 
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative w-full aspect-[16/10] overflow-hidden rounded-xl border border-white/10 shadow-2xl group"
          >
            <img 
              src={IMAGES.lobby} 
              alt="Hotel Lobby & Reception" 
              className="w-full h-full object-cover transform group-hover:scale-103 transition-transform duration-1000" 
              loading="lazy" 
            />
            {/* Bottom Dark Gradient Shadow */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

            {/* Floating Glassmorphism Booking Card */}
            <div className="absolute bottom-4 left-4 right-4 backdrop-blur-md bg-black/60 border border-white/10 rounded-lg p-3 flex justify-between items-center shadow-lg pointer-events-auto">
              <div className="flex gap-4 md:gap-6 text-left">
                <div>
                  <span className="block text-[8px] uppercase tracking-wider text-white/40 font-medium">Check In</span>
                  <span className="text-[10px] text-white font-serif uppercase tracking-widest">Select Date</span>
                </div>
                <div className="border-l border-white/10 pl-4 md:pl-6">
                  <span className="block text-[8px] uppercase tracking-wider text-white/40 font-medium">Guests</span>
                  <span className="text-[10px] text-white font-serif uppercase tracking-widest">2 Adults</span>
                </div>
              </div>
              <button 
                onClick={onInquiryClick}
                className="bg-[#C5A880] hover:bg-white text-[#121212] text-[9px] uppercase tracking-widest font-semibold px-4 py-2.5 rounded transition-all duration-300 shadow-md"
              >
                Check Availability
              </button>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};
