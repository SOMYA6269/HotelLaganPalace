import { ShieldCheck, MapPin, Award, Heart } from 'lucide-react';
import { RevealText } from '../ui/RevealText';

export const WhyChooseUs = () => {
  const points = [
    {
      icon: <MapPin size={28} />,
      badge: "Prime Location",
      title: "2-Minute Walk from Dewas Junction",
      desc: "Located right next to the railway station, offering immediate travel access and zero transit hassle."
    },
    {
      icon: <Heart size={28} />,
      badge: "Family Friendly",
      title: "Comfortable Family Accommodations",
      desc: "Special interconnected multi-bed rooms designed for families visiting the Chamunda Mata Tekri temple."
    },
    {
      icon: <Award size={28} />,
      badge: "Event Hosting",
      title: "Banquet Hall & Catering Management",
      desc: "We host birthday celebrations, marriage functions, and corporate meets with full catering packages."
    },
    {
      icon: <ShieldCheck size={28} />,
      badge: "24/7 Service",
      title: "Around-the-clock Hospitality",
      desc: "Our reception, room service, and secure premises are available 24 hours a day, 7 days a week."
    }
  ];

  return (
    <section className="py-24 md:py-36 bg-[#121212] text-white border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-6 md:px-16">
        
        <div className="text-center mb-16 md:mb-24">
          <RevealText>
            <p className="text-[#C5A880] text-[10px] md:text-xs tracking-[0.3em] uppercase mb-4">Why Choose Us</p>
          </RevealText>
          <RevealText delay={0.1}>
            <h2 className="font-serif text-3xl md:text-5xl">The Lagan Palace Promise</h2>
          </RevealText>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
          {points.map((point, idx) => (
            <div 
              key={idx}
              className="flex flex-col items-center text-center p-8 bg-white/5 border border-white/10 hover:border-[#C5A880]/30 transition-all duration-500 rounded-sm"
            >
              <div className="text-[#C5A880] mb-6">
                {point.icon}
              </div>
              <span className="text-[9px] uppercase tracking-widest text-[#C5A880] mb-2 font-medium bg-[#C5A880]/10 px-3 py-1 rounded-full">
                {point.badge}
              </span>
              <h4 className="font-serif text-base mb-3 font-medium">{point.title}</h4>
              <p className="text-xs text-white/50 font-light leading-relaxed">{point.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
