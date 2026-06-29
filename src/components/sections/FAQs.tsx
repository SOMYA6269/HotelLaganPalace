import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { FAQ_DATA } from '../../constants/hotelData';
import { RevealText } from '../ui/RevealText';

export const FAQs = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleAccordion = (idx: number) => {
    setActiveIndex(activeIndex === idx ? null : idx);
  };

  return (
    <section className="py-24 md:py-36 bg-[#F7F5F0] text-[#1A1A1A]">
      <div className="max-w-[800px] mx-auto px-6">
        
        <div className="text-center mb-16">
          <RevealText>
            <p className="text-[#C5A880] text-[10px] md:text-xs tracking-[0.3em] uppercase mb-4">Questions & Answers</p>
          </RevealText>
          <RevealText delay={0.1}>
            <h2 className="font-serif text-3xl md:text-5xl">Frequently Asked</h2>
          </RevealText>
        </div>

        <div className="space-y-4">
          {FAQ_DATA.map((faq, idx) => {
            const isOpen = activeIndex === idx;

            return (
              <div 
                key={idx} 
                className="border-b border-[#1A1A1A]/10 pb-4"
              >
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full flex justify-between items-center text-left py-4 focus:outline-none group"
                >
                  <span className="font-serif text-sm md:text-base font-medium text-[#1A1A1A] group-hover:text-[#C5A880] transition-colors duration-300">
                    {faq.q}
                  </span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-[#C5A880] ml-4"
                  >
                    <ChevronDown size={18} />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="text-xs md:text-sm text-[#1A1A1A]/60 font-light leading-relaxed pb-4">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
