import { motion } from 'framer-motion';
import { Clock, Utensils, CalendarCheck } from 'lucide-react';
import { RevealText } from '../ui/RevealText';

export const GuestJourney = () => {
  const steps = [
    { icon: <Clock size={20} />, title: "The Arrival", desc: "A seamless check-in experience accompanied by traditional welcome gestures." },
    { icon: <Utensils size={20} />, title: "The Stay", desc: "Unwind in your meticulously prepared suite, featuring premium amenities." },
    { icon: <CalendarCheck size={20} />, title: "The Experience", desc: "Indulge in our curated dining and explore the spiritual heart of Dewas." },
  ];

  return (
    <section className="bg-[#F7F5F0] py-24 md:py-48">
      <div className="max-w-[1000px] mx-auto px-6 md:px-16">
        <div className="text-center mb-20">
          <RevealText><p className="text-[#C5A880] text-[10px] md:text-xs tracking-[0.3em] uppercase mb-4">The Itinerary</p></RevealText>
          <RevealText delay={0.1}><h2 className="font-serif text-3xl md:text-5xl text-[#1A1A1A]">Your Journey With Us</h2></RevealText>
        </div>
        
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-[19px] md:left-1/2 top-0 bottom-0 w-[1px] bg-[#C5A880]/30 md:-translate-x-1/2" />
          
          <div className="space-y-16 md:space-y-24">
            {steps.map((step, idx) => (
              <div key={idx} className={`relative flex flex-col md:flex-row items-start md:items-center ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Center Node */}
                <div className="absolute left-[8px] md:left-1/2 md:-translate-x-1/2 w-6 h-6 rounded-full bg-[#F7F5F0] border-2 border-[#C5A880] flex items-center justify-center z-10">
                   <div className="w-1.5 h-1.5 rounded-full bg-[#C5A880]" />
                </div>
                
                {/* Content */}
                <motion.div 
                  initial={{ opacity: 0, x: idx % 2 === 0 ? 50 : -50 }} 
                  whileInView={{ opacity: 1, x: 0 }} 
                  viewport={{ once: true, margin: "-100px" }} 
                  transition={{ duration: 0.8 }}
                  className={`ml-12 md:ml-0 md:w-1/2 ${idx % 2 === 0 ? 'md:pl-16 text-left' : 'md:pr-16 md:text-right'}`}
                >
                  <div className={`text-[#C5A880] mb-4 flex ${idx % 2 === 0 ? 'justify-start' : 'md:justify-end justify-start'}`}>{step.icon}</div>
                  <h3 className="font-serif text-2xl text-[#1A1A1A] mb-3">{step.title}</h3>
                  <p className="text-[#1A1A1A]/60 font-light text-sm md:text-base leading-relaxed">{step.desc}</p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
