import { Phone, Mail, Navigation, MessageCircle } from 'lucide-react';
import { Instagram, Facebook } from '../ui/BrandIcons';
import { HOTEL } from '../../constants/hotelData';

export const Footer = () => {
  const mapQuery = encodeURIComponent("Hotel Lagan Palace, 6, Main Railway Station Road, Adarsh Nagar, Dewas, Madhya Pradesh 455001");
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;

  return (
    <footer id="contact" className="bg-[#0a0a0a] text-white pt-24 md:pt-32 pb-36 md:pb-24 px-6 md:px-16 border-t border-white/5 scroll-mt-20">
       <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 mb-20 md:mb-32">
          
          <div className="md:col-span-5">
            <h3 className="font-serif text-xl md:text-2xl text-[#C5A880] mb-6 md:mb-8 tracking-widest">HOTEL LAGAN PALACE</h3>
            <p className="text-white/50 font-light text-sm max-w-sm leading-relaxed mb-8">
              {HOTEL.address}
            </p>
            <div className="space-y-4 text-sm font-light text-white/80">
              <a href={`tel:${HOTEL.phonePrimary.replace(/\s+/g, '')}`} className="flex items-center hover:text-[#C5A880] transition-colors">
                <Phone size={16} className="mr-4 text-[#C5A880]" /> {HOTEL.phonePrimary}
              </a>
              <a href={`tel:${HOTEL.phoneSecondary.replace(/\s+/g, '')}`} className="flex items-center hover:text-[#C5A880] transition-colors">
                <Phone size={16} className="mr-4 text-[#C5A880]" /> {HOTEL.phoneSecondary} (Events)
              </a>
              <a href={`mailto:${HOTEL.email}`} className="flex items-center hover:text-[#C5A880] transition-colors">
                <Mail size={16} className="mr-4 text-[#C5A880]" /> {HOTEL.email}
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-[10px] uppercase tracking-[0.2em] text-white/40 mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm font-light text-white/70">
              {[
                { name: 'Standard & Deluxe Rooms', href: '#rooms' },
                { name: 'Family Stay Suites', href: '#rooms' },
                { name: 'Dining & Catering Services', href: '#restaurant' },
                { name: 'Banquets & Marriages', href: '#banquet' },
                { name: 'Location Map', href: '#location' }
              ].map(link => (
                <li key={link.name}><a href={link.href} className="hover:text-[#C5A880] transition-colors">{link.name}</a></li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-[10px] uppercase tracking-[0.2em] text-white/40 mb-6">Reservations & Events</h4>
            <p className="text-sm font-light text-white/50 mb-6">Get in touch with us for booking accommodations, banquets, marriages, and birthdays.</p>
            
            {/* Quick Action buttons in footer */}
            <div className="flex flex-wrap gap-2.5 mb-8">
              <a 
                href={`tel:${HOTEL.phonePrimary.replace(/\s+/g, '')}`}
                className="bg-[#C5A880] text-[#121212] hover:bg-white px-4 py-2.5 rounded-sm text-[10px] uppercase tracking-wider font-semibold transition-all flex items-center space-x-2"
              >
                <Phone size={12} />
                <span>Call Now</span>
              </a>
              <a 
                href={`https://wa.me/${HOTEL.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="bg-green-600 text-white hover:bg-green-700 px-4 py-2.5 rounded-sm text-[10px] uppercase tracking-wider font-semibold transition-all flex items-center space-x-2"
              >
                <MessageCircle size={12} />
                <span>WhatsApp</span>
              </a>
              <a 
                href={directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="border border-[#C5A880] text-[#C5A880] hover:bg-[#C5A880] hover:text-[#121212] px-4 py-2.5 rounded-sm text-[10px] uppercase tracking-wider font-semibold transition-all flex items-center space-x-2"
              >
                <Navigation size={12} />
                <span>Directions</span>
              </a>
            </div>

            <div className="flex space-x-6 text-white/40">
               <a href={`https://wa.me/${HOTEL.whatsapp}`} target="_blank" rel="noreferrer" className="hover:text-[#C5A880] transition-colors"><Instagram size={20} strokeWidth={1.5} /></a>
               <a href={`https://wa.me/${HOTEL.whatsapp}`} target="_blank" rel="noreferrer" className="hover:text-[#C5A880] transition-colors"><Facebook size={20} strokeWidth={1.5} /></a>
            </div>
          </div>

       </div>

       {/* Massive Typography Footer */}
       <div className="overflow-hidden border-t border-white/10 pt-8 md:pt-12 flex flex-col md:flex-row justify-between items-center text-white/30 text-[9px] md:text-[10px] uppercase tracking-widest gap-6 text-center md:text-left">
         <p>&copy; {new Date().getFullYear()} Hotel Lagan Palace.</p>
         <h1 className="font-serif text-[20vw] md:text-[15vw] leading-none text-white/5 pointer-events-none select-none tracking-tighter mt-4 md:mt-0">LAGAN</h1>
         <p>Comfort & Hospitality</p>
       </div>
    </footer>
  );
};
