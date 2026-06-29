import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Phone, Mail, MapPin } from 'lucide-react';
import { HOTEL, IMAGES } from '../../constants/hotelData';
import { Instagram, Facebook } from '../ui/BrandIcons';

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = ['hero', 'hotel', 'rooms', 'restaurant', 'banquet', 'gallery', 'location', 'reviews', 'contact'];
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -40% 0px',
      threshold: 0
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          setActiveSection(id);
          window.history.replaceState(null, '', `#${id}`);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach(id => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  const menuItems = [
    { label: 'Home', link: '#hero', id: 'hero' },
    { label: 'The Hotel', link: '#hotel', id: 'hotel' },
    { label: 'Residences', link: '#rooms', id: 'rooms' },
    { label: 'Dining', link: '#restaurant', id: 'restaurant' },
    { label: 'Banquets & Events', link: '#banquet', id: 'banquet' },
    { label: 'Gallery', link: '#gallery', id: 'gallery' },
    { label: 'Location Map', link: '#location', id: 'location' },
    { label: 'Guest Experiences', link: '#reviews', id: 'reviews' },
    { label: 'Contact', link: '#contact', id: 'contact' }
  ];

  return (
    <>
      <nav className={`fixed w-full z-40 transition-all duration-700 ${scrolled ? 'py-4 bg-[#121212]/95 backdrop-blur-md border-b border-white/5' : 'py-6 md:py-8 bg-gradient-to-b from-black/80 to-transparent'}`}>
        <div className="px-6 md:px-16 flex justify-between items-center">
          <a href="#hero" className="text-[#C5A880] font-serif text-lg md:text-xl tracking-[0.2em] uppercase font-medium hover:text-white transition-colors">
            Lagan Palace
          </a>
          
          <div className="hidden md:flex items-center space-x-12">
            <a href="#hotel" className={`text-xs uppercase tracking-widest transition-colors ${activeSection === 'hotel' ? 'text-[#C5A880]' : 'text-white hover:text-[#C5A880]'}`}>The Hotel</a>
            <a href="#rooms" className={`text-xs uppercase tracking-widest transition-colors ${activeSection === 'rooms' ? 'text-[#C5A880]' : 'text-white hover:text-[#C5A880]'}`}>Residences</a>
            <button onClick={() => setIsOpen(true)} className="flex items-center space-x-3 group">
              <span className="text-xs uppercase tracking-widest text-white group-hover:text-[#C5A880] transition-colors">Menu</span>
              <div className="space-y-1.5">
                <div className="w-6 h-[1px] bg-white group-hover:bg-[#C5A880] transition-colors" />
                <div className="w-4 h-[1px] bg-white group-hover:bg-[#C5A880] transition-colors ml-auto" />
              </div>
            </button>
          </div>

          <button onClick={() => setIsOpen(true)} className="md:hidden text-white flex flex-col space-y-1.5 items-end">
            <div className="w-6 h-[1px] bg-white" />
            <div className="w-4 h-[1px] bg-white" />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="fixed inset-0 z-50 overflow-hidden flex"
          >
            {/* Blurred Hotel Lobby Background Image */}
            <div 
              className="absolute inset-0 bg-cover bg-center pointer-events-none scale-105 filter blur-sm transition-all"
              style={{ backgroundImage: `url(${IMAGES.lobby})` }}
            />
            {/* Dark Luxury Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/75 backdrop-blur-md" />

            {/* Menu Panel Grid */}
            <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-16 flex flex-col justify-between py-12 md:py-20 h-full overflow-y-auto">
              
              {/* Top Header */}
              <div className="flex justify-between items-center border-b border-white/10 pb-6">
                <span className="text-[#C5A880] font-serif text-lg tracking-[0.2em] uppercase">Lagan Palace</span>
                <button 
                  onClick={() => setIsOpen(false)} 
                  className="text-white hover:text-[#C5A880] transition-colors flex items-center space-x-2 text-xs uppercase tracking-widest"
                >
                  <span>Close</span>
                  <X size={24} strokeWidth={1} />
                </button>
              </div>

              {/* Main Content Grid */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-center my-auto py-8">
                
                {/* Left: Nav items */}
                <div className="md:col-span-7 flex flex-col space-y-4 md:space-y-6">
                  {menuItems.map((item, i) => (
                    <motion.div key={item.label} className="overflow-hidden">
                      <motion.a 
                        href={item.link}
                        initial={{ y: "100%" }} 
                        animate={{ y: 0 }} 
                        transition={{ delay: 0.05 + (i * 0.05), duration: 0.6, ease: [0.77, 0, 0.175, 1] }}
                        className={`font-serif text-2xl sm:text-3xl md:text-5xl lg:text-6xl hover:text-[#C5A880] transition-colors text-left block w-fit ${activeSection === item.id ? 'text-[#C5A880]' : 'text-white'}`}
                        onClick={() => setIsOpen(false)}
                      >
                        {item.label}
                      </motion.a>
                    </motion.div>
                  ))}
                </div>

                {/* Right: Contact details */}
                <motion.div 
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  className="md:col-span-5 border-t md:border-t-0 md:border-l border-white/10 pt-8 md:pt-0 md:pl-12 flex flex-col space-y-8"
                >
                  <div>
                    <h4 className="text-[10px] uppercase tracking-[0.2em] text-[#C5A880] mb-4">The Palace Address</h4>
                    <p className="text-white/70 text-xs md:text-sm font-light leading-relaxed flex items-start">
                      <MapPin size={16} className="mr-3 text-[#C5A880] flex-shrink-0 mt-0.5" />
                      {HOTEL.address}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-[10px] uppercase tracking-[0.2em] text-[#C5A880] mb-4">Bookings & Inquiries</h4>
                    <div className="space-y-3">
                      <a href={`tel:${HOTEL.phonePrimary.replace(/\s+/g, '')}`} className="flex items-center text-white/70 text-xs md:text-sm font-light hover:text-[#C5A880] transition-colors">
                        <Phone size={14} className="mr-3 text-[#C5A880]" /> {HOTEL.phonePrimary}
                      </a>
                      <a href={`tel:${HOTEL.phoneSecondary.replace(/\s+/g, '')}`} className="flex items-center text-white/70 text-xs md:text-sm font-light hover:text-[#C5A880] transition-colors">
                        <Phone size={14} className="mr-3 text-[#C5A880]" /> {HOTEL.phoneSecondary} (Events)
                      </a>
                      <a href={`mailto:${HOTEL.email}`} className="flex items-center text-white/70 text-xs md:text-sm font-light hover:text-[#C5A880] transition-colors">
                        <Mail size={14} className="mr-3 text-[#C5A880]" /> {HOTEL.email}
                      </a>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-[10px] uppercase tracking-[0.2em] text-[#C5A880] mb-4">Spiritual Proximity</h4>
                    <p className="text-white/50 text-xs font-light leading-relaxed">
                      Just a 4-minute stroll from Dewas Junction. Ideal stay for visits to Chamunda Mata Temple (Tekri) & Ujjain Mahakaleshwar.
                    </p>
                  </div>
                </motion.div>

              </div>

              {/* Bottom Footer */}
              <div className="flex flex-col sm:flex-row justify-between items-center border-t border-white/10 pt-6 text-[10px] uppercase tracking-widest text-white/40 gap-4">
                <p>&copy; {new Date().getFullYear()} Hotel Lagan Palace. Dewas.</p>
                <div className="flex space-x-6">
                  <a href={`https://wa.me/${HOTEL.whatsapp}`} target="_blank" rel="noreferrer" className="hover:text-[#C5A880] transition-colors flex items-center space-x-2">
                    <Facebook size={14} /> <span>Facebook</span>
                  </a>
                  <a href={`https://wa.me/${HOTEL.whatsapp}`} target="_blank" rel="noreferrer" className="hover:text-[#C5A880] transition-colors flex items-center space-x-2">
                    <Instagram size={14} /> <span>Instagram</span>
                  </a>
                </div>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

