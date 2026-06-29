import { Quote, Star } from 'lucide-react';
import { REVIEWS_DATA } from '../../constants/hotelData';

export const Reviews = () => {
  return (
    <section id="reviews" className="bg-[#121212] py-24 border-t border-white/5 overflow-hidden scroll-mt-20">
      <div className="mb-16 text-center">
        <p className="text-[#C5A880] text-[10px] uppercase tracking-[0.3em]">Guest Experiences</p>
      </div>
      <div className="relative w-full overflow-hidden">
        <div className="animate-marquee flex items-center">
          {[...REVIEWS_DATA, ...REVIEWS_DATA].map((review, idx) => (
            <div key={idx} className="w-screen md:w-[50vw] flex-shrink-0 px-8 md:px-16 text-center">
               <Quote className="mx-auto text-[#C5A880]/30 mb-6" size={32} />
               <p className="font-serif text-xl md:text-2xl text-white leading-relaxed italic">"{review.text}"</p>
               <p className="text-[#C5A880] text-[10px] uppercase tracking-widest mt-4">— Verified Review ({review.source})</p>
               <div className="flex justify-center mt-4 space-x-1 text-[#C5A880]">
                 {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" stroke="none" />)}
               </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
