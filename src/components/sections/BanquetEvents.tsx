import { motion } from 'framer-motion';
import { Calendar, Users } from 'lucide-react';
import { EVENTS_DATA, IMAGES } from '../../constants/hotelData';
import { RevealText } from '../ui/RevealText';

interface BanquetEventsProps {
  onInquiryClick: (type?: 'room' | 'event', optionName?: string) => void;
}

export const BanquetEvents = ({ onInquiryClick }: BanquetEventsProps) => {
  return (
    <section id="banquet" className="bg-[#121212] py-24 md:py-36 text-white relative overflow-hidden scroll-mt-20">
      <div className="max-w-[1400px] mx-auto px-6 md:px-16 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left Column: Details */}
        <div className="lg:col-span-5">
          <RevealText>
            <p className="text-[#C5A880] text-[10px] md:text-xs tracking-[0.3em] uppercase mb-6">Celebrations & Gatherings</p>
          </RevealText>
          <RevealText delay={0.1}>
            <h2 className="font-serif text-3xl md:text-5xl leading-tight mb-8">Grand Banquets <br />& Event Spaces</h2>
          </RevealText>
          <p className="text-white/60 font-light leading-relaxed text-sm md:text-base mb-10">
            Hotel Lagan Palace provides the perfect venue for your life's milestone celebrations. With customized banquet decor, seating layouts, and in-house multi-cuisine catering, our staff handles everything.
          </p>

          <div className="space-y-6">
            {EVENTS_DATA.map((event, idx) => (
              <div 
                key={idx} 
                className="border-b border-white/10 pb-4 hover:border-[#C5A880]/50 transition-colors cursor-pointer group"
                onClick={() => onInquiryClick('event', event.title)}
              >
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-serif text-lg text-white group-hover:text-[#C5A880] transition-colors">{event.title}</h4>
                  <div className="flex items-center space-x-2 text-xs text-white/50">
                    <Users size={12} className="text-[#C5A880]" />
                    <span>{event.capacity}</span>
                  </div>
                </div>
                <p className="text-xs text-white/40 font-light leading-relaxed">{event.desc}</p>
              </div>
            ))}
          </div>

          <button 
            onClick={() => onInquiryClick('event')}
            className="mt-10 bg-[#C5A880] text-[#121212] px-8 py-4 text-[10px] uppercase tracking-[0.2em] font-medium hover:bg-white transition-colors duration-500 rounded-sm flex items-center space-x-2"
          >
            <Calendar size={14} />
            <span>Book Venue Now</span>
          </button>
        </div>

        {/* Right Column: Landscape Image & Floating Booking Card */}
        <div className="lg:col-span-7 relative flex items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }} 
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative w-full aspect-[16/10] overflow-hidden rounded-xl border border-white/10 shadow-2xl group"
          >
            <img 
              src={IMAGES.banquet} 
              alt="Grand Banquet & Event Spaces" 
              className="w-full h-full object-cover transform group-hover:scale-103 transition-transform duration-1000" 
              loading="lazy" 
            />
            {/* Dark bottom shadow */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

            {/* Floating Glassmorphism Banquet Booking Card */}
            <div className="absolute bottom-4 left-4 right-4 backdrop-blur-md bg-black/60 border border-white/10 rounded-lg p-3 flex justify-between items-center shadow-lg pointer-events-auto">
              <div className="flex gap-4 md:gap-6 text-left">
                <div>
                  <span className="block text-[8px] uppercase tracking-wider text-white/40 font-medium">Banquets</span>
                  <span className="text-[10px] text-white font-serif uppercase tracking-widest">300 Guests Max</span>
                </div>
                <div className="border-l border-white/10 pl-4 md:pl-6">
                  <span className="block text-[8px] uppercase tracking-wider text-white/40 font-medium">Services</span>
                  <span className="text-[10px] text-white font-serif uppercase tracking-widest">Full Catering</span>
                </div>
              </div>
              <button 
                onClick={() => onInquiryClick('event')}
                className="bg-[#C5A880] hover:bg-white text-[#121212] text-[9px] uppercase tracking-widest font-semibold px-4 py-2.5 rounded transition-all duration-300 shadow-md"
              >
                Inquire Venue
              </button>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};
