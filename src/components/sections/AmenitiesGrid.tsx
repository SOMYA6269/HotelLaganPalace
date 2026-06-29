import * as Icons from 'lucide-react';
import { AMENITIES_LIST } from '../../constants/hotelData';
import { RevealText } from '../ui/RevealText';

export const AmenitiesGrid = () => {
  return (
    <section className="py-24 md:py-36 bg-[#F7F5F0] text-[#1A1A1A]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-16">
        
        <div className="text-center mb-16 md:mb-24">
          <RevealText>
            <p className="text-[#C5A880] text-[10px] md:text-xs tracking-[0.3em] uppercase mb-4">Our Services</p>
          </RevealText>
          <RevealText delay={0.1}>
            <h2 className="font-serif text-3xl md:text-5xl">Bespoke Guest Comforts</h2>
          </RevealText>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 md:gap-12">
          {AMENITIES_LIST.map((item, index) => {
            // Dynamically resolve lucide icons
            const IconComponent = (Icons as any)[item.icon] || Icons.HelpCircle;
            
            return (
              <div 
                key={index}
                className="flex flex-col items-start p-6 bg-white border border-[#C5A880]/10 hover:border-[#C5A880]/40 transition-all duration-500 rounded-sm shadow-sm hover:shadow-md group"
              >
                <div className="text-[#C5A880] mb-4 group-hover:scale-115 transition-transform duration-500">
                  <IconComponent size={24} strokeWidth={1.5} />
                </div>
                <h4 className="font-serif text-sm md:text-base font-semibold mb-2 text-[#1A1A1A]">{item.title}</h4>
                <p className="text-xs text-[#1A1A1A]/60 font-light leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
