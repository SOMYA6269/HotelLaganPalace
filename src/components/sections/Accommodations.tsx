import { motion } from 'framer-motion';
import { RevealText } from '../ui/RevealText';
import { STANDARD_ROOMS, DELUXE_ROOMS, FAMILY_ROOMS } from '../../constants/hotelData';
import { Users, Layout, Wind, ShieldCheck, Phone, MessageSquare } from 'lucide-react';

interface AccommodationsProps {
  onInquiryClick: (type?: 'room' | 'event', optionName?: string) => void;
  onCallClick: () => void;
}

export const Accommodations = ({ onInquiryClick, onCallClick }: AccommodationsProps) => {
  const categories = [
    { title: "Standard Non-AC Rooms", data: STANDARD_ROOMS, subtitle: "Elegant ventilation & budget-friendly stays" },
    { title: "Deluxe AC Rooms", data: DELUXE_ROOMS, subtitle: "Luxury climate control & modern amenities" },
    { title: "Family Stay Suites", data: FAMILY_ROOMS, subtitle: "Spacious multi-bed suites for groups & pilgrimages" }
  ];

  return (
    <section className="bg-[#F7F5F0] py-16 md:py-36 relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 md:px-16 mb-16">
        <RevealText className="text-center">
          <p className="text-[#C5A880] text-[10px] md:text-xs tracking-[0.3em] uppercase mb-4">Residences</p>
        </RevealText>
        <RevealText delay={0.1} className="text-center">
          <h2 className="font-serif text-3xl md:text-5xl text-[#1A1A1A]">Rooms & Suites</h2>
        </RevealText>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 md:px-16 space-y-24">
        {categories.map((category, catIdx) => (
          <div key={catIdx} className="space-y-12">
            
            {/* Category Header */}
            <div className="border-b border-[#1A1A1A]/10 pb-4">
              <h3 className="font-serif text-xl md:text-2xl text-[#1A1A1A] font-semibold">{category.title}</h3>
              <p className="text-xs text-[#1A1A1A]/50 font-light mt-1 uppercase tracking-wider">{category.subtitle}</p>
            </div>

            {/* Room List within Category */}
            <div className="space-y-16">
              {category.data.map((room, idx) => {
                const isEven = idx % 2 === 0;

                return (
                  <div 
                    key={room.id}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-16 items-center"
                  >
                    {/* Gallery Images Column */}
                    <div className={`lg:col-span-7 overflow-hidden group ${isEven ? '' : 'lg:order-2'}`}>
                      <div className="grid grid-cols-12 gap-2">
                        {/* Primary Image */}
                        <div className="col-span-8">
                          <motion.div 
                            initial={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
                            className="aspect-[4/3] overflow-hidden border border-[#C5A880]/10 rounded-sm"
                          >
                            <img 
                              src={room.gallery[0]} 
                              alt={room.name} 
                              className="w-full h-full object-cover transform group-hover:scale-103 transition-transform duration-700 ease-out" 
                              loading="lazy"
                            />
                          </motion.div>
                        </div>
                        {/* Secondary Image */}
                        <div className="col-span-4 flex flex-col gap-2">
                          <div className="aspect-square overflow-hidden border border-[#C5A880]/10 rounded-sm">
                            <img 
                              src={room.gallery[1] || room.gallery[0]} 
                              alt={`${room.name} secondary`} 
                              className="w-full h-full object-cover" 
                              loading="lazy"
                            />
                          </div>
                          <div className="bg-[#121212] flex-1 flex flex-col items-center justify-center text-center p-2 rounded-sm border border-[#C5A880]/20">
                            <span className="text-[9px] uppercase tracking-wider text-[#C5A880] block font-medium">Bespoke</span>
                            <span className="text-[8px] uppercase tracking-widest text-white/50 block">Comfort</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Text Details Column */}
                    <div className={`lg:col-span-5 flex flex-col justify-center ${isEven ? '' : 'lg:order-1'}`}>
                      <RevealText>
                        <h4 className="font-serif text-2xl md:text-3xl mb-2 text-[#1A1A1A]">{room.name}</h4>
                      </RevealText>
                      
                      <RevealText delay={0.1}>
                        <p className="text-[#C5A880] text-xs font-semibold tracking-wider uppercase mb-4">{room.price}</p>
                      </RevealText>

                      <motion.p 
                        initial={{ opacity: 0 }} 
                        whileInView={{ opacity: 1 }} 
                        viewport={{ once: true }} 
                        transition={{ delay: 0.3 }} 
                        className="text-[#1A1A1A]/60 font-light leading-relaxed mb-6 text-sm md:text-base"
                      >
                        {room.description}
                      </motion.p>

                      {/* Specs */}
                      <motion.div 
                        initial={{ opacity: 0 }} 
                        whileInView={{ opacity: 1 }} 
                        viewport={{ once: true }} 
                        transition={{ delay: 0.4 }} 
                        className="grid grid-cols-2 gap-3 mb-6 border-t border-[#1A1A1A]/10 pt-4 text-xs text-[#1A1A1A]/80 font-medium"
                      >
                        <span className="flex items-center"><Users size={13} className="text-[#C5A880] mr-2" /> {room.occupancy}</span>
                        <span className="flex items-center"><Layout size={13} className="text-[#C5A880] mr-2" /> {room.size}</span>
                        <span className="flex items-center"><Wind size={13} className="text-[#C5A880] mr-2" /> {room.id.includes('non-ac') ? 'Ceiling Fan' : 'Air Conditioned'}</span>
                        <span className="flex items-center"><ShieldCheck size={13} className="text-[#C5A880] mr-2" /> Room Service</span>
                      </motion.div>

                      {/* Amenities pills */}
                      <motion.div 
                        initial={{ opacity: 0 }} 
                        whileInView={{ opacity: 1 }} 
                        viewport={{ once: true }} 
                        transition={{ delay: 0.45 }}
                        className="flex flex-wrap gap-1.5 mb-6"
                      >
                        {room.amenities.map((amenity, key) => (
                          <span key={key} className="text-[8px] md:text-[9px] bg-white border border-[#C5A880]/20 text-[#1A1A1A]/70 px-2 py-0.5 rounded-sm uppercase tracking-wide">
                            {amenity}
                          </span>
                        ))}
                      </motion.div>

                      {/* Actions */}
                      <motion.div 
                        initial={{ opacity: 0 }} 
                        whileInView={{ opacity: 1 }} 
                        viewport={{ once: true }} 
                        transition={{ delay: 0.5 }}
                        className="flex gap-2"
                      >
                        <button 
                          onClick={() => onInquiryClick('room', room.name)}
                          className="text-[9px] md:text-[10px] tracking-[0.2em] uppercase border border-[#1A1A1A] px-4 py-3 hover:bg-[#1A1A1A] hover:text-white transition-colors duration-500 rounded-sm flex-1 text-center font-medium"
                        >
                          Book Stay
                        </button>
                        <button 
                          onClick={onCallClick}
                          className="bg-[#C5A880] hover:bg-[#121212] hover:text-white text-[#121212] text-[10px] px-3.5 py-3 transition-colors duration-500 rounded-sm flex items-center justify-center"
                          aria-label="Call Hotel"
                        >
                          <Phone size={13} />
                        </button>
                        <a 
                          href={`https://wa.me/919827798456?text=${encodeURIComponent(`Hello Hotel Lagan Palace, I would like to make an inquiry for the ${room.name}`)}`}
                          target="_blank" 
                          rel="noreferrer"
                          className="bg-green-600 hover:bg-green-700 text-white text-[10px] px-3.5 py-3 transition-colors duration-500 rounded-sm flex items-center justify-center"
                          aria-label="WhatsApp Book"
                        >
                          <MessageSquare size={13} />
                        </a>
                      </motion.div>
                    </div>

                  </div>
                );
              })}
            </div>

          </div>
        ))}
      </div>
    </section>
  );
};
