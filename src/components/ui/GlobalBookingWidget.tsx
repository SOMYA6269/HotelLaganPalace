import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Users, MessageCircle, Phone, ChevronUp, ChevronDown, Check } from 'lucide-react';
import { HOTEL } from '../../constants/hotelData';

interface GlobalBookingWidgetProps {
  onInquiryClick: (type: 'room' | 'event', selection?: string, date?: string, guests?: string) => void;
}

export const GlobalBookingWidget = ({ onInquiryClick }: GlobalBookingWidgetProps) => {
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMobileExpanded, setIsMobileExpanded] = useState(false);

  // Form states
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2 Adults');

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollHeight = document.documentElement.scrollHeight;
      const clientHeight = document.documentElement.clientHeight;
      const isAtBottom = currentScrollY + clientHeight >= scrollHeight - 50;

      if (currentScrollY < 120) {
        setVisible(true);
      } else if (isAtBottom) {
        setVisible(true);
      } else if (currentScrollY > lastScrollY) {
        setVisible(false); // Scrolling down - hide
        setIsMobileExpanded(false); // collapse on scroll down
      } else {
        setVisible(true); // Scrolling up - show
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const handleContainerClick = (id: string) => {
    const el = document.getElementById(id) as HTMLInputElement | null;
    if (el) {
      try {
        el.showPicker();
      } catch (err) {
        el.focus();
      }
    }
  };

  const handleWhatsAppBooking = () => {
    const message = `Hello Hotel Lagan Palace, I would like to book a stay.\nCheck-In: ${checkIn || 'Not selected'}\nCheck-Out: ${checkOut || 'Not selected'}\nGuests: ${guests}`;
    window.open(`https://wa.me/${HOTEL.whatsapp}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleCheckAvailability = () => {
    onInquiryClick('room', 'Premium Room Booking', checkIn, guests);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="fixed bottom-0 left-0 w-full z-40 px-4 pb-4 md:p-6 pointer-events-none"
        >
          <div className="max-w-[1200px] mx-auto pointer-events-auto">
            
            {/* DESKTOP WIDGET */}
            <div className="hidden md:flex bg-[#121212]/90 backdrop-blur-xl border border-[#C5A880]/30 shadow-[0_-10px_30px_rgba(0,0,0,0.5)] rounded-sm overflow-hidden items-center justify-between p-2">
              <div className="flex items-center space-x-2 flex-grow">
                {/* Check In */}
                <div 
                  onClick={() => handleContainerClick('checkin-input')}
                  className="flex-1 px-4 py-2 border-r border-white/10 relative group cursor-pointer"
                >
                  <span className="block text-[8px] uppercase tracking-widest text-[#C5A880] mb-1 font-semibold flex items-center">
                    <Calendar size={10} className="mr-1" /> Check In
                  </span>
                  <input
                    id="checkin-input"
                    type="date"
                    value={checkIn}
                    onClick={(e) => e.stopPropagation()}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="bg-transparent text-xs text-white outline-none w-full cursor-pointer hover:text-[#C5A880] transition-colors"
                  />
                </div>

                {/* Check Out */}
                <div 
                  onClick={() => handleContainerClick('checkout-input')}
                  className="flex-1 px-4 py-2 border-r border-white/10 relative group cursor-pointer"
                >
                  <span className="block text-[8px] uppercase tracking-widest text-[#C5A880] mb-1 font-semibold flex items-center">
                    <Calendar size={10} className="mr-1" /> Check Out
                  </span>
                  <input
                    id="checkout-input"
                    type="date"
                    value={checkOut}
                    onClick={(e) => e.stopPropagation()}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="bg-transparent text-xs text-white outline-none w-full cursor-pointer hover:text-[#C5A880] transition-colors"
                  />
                </div>

                {/* Guests */}
                <div className="flex-1 px-4 py-2 border-r border-white/10 relative group">
                  <span className="block text-[8px] uppercase tracking-widest text-[#C5A880] mb-1 font-semibold flex items-center">
                    <Users size={10} className="mr-1" /> Guests
                  </span>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="bg-transparent text-xs text-white outline-none w-full cursor-pointer hover:text-[#C5A880] transition-colors appearance-none"
                    style={{ background: 'none' }}
                  >
                    <option value="1 Adult" className="bg-[#121212]">1 Adult</option>
                    <option value="2 Adults" className="bg-[#121212]">2 Adults</option>
                    <option value="Family (4)" className="bg-[#121212]">Family (4)</option>
                    <option value="Family (6)" className="bg-[#121212]">Family (6)</option>
                    <option value="Group" className="bg-[#121212]">Group</option>
                  </select>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-2 pl-4">
                <button
                  onClick={handleCheckAvailability}
                  className="bg-[#C5A880] hover:bg-white text-[#121212] px-6 py-3 text-[10px] uppercase tracking-[0.2em] font-medium transition-colors h-11 rounded-sm flex items-center space-x-2"
                >
                  <Check size={12} />
                  <span>Check Availability</span>
                </button>
                
                <a
                  href={`https://wa.me/${HOTEL.whatsapp}`}
                  onClick={(e) => { e.preventDefault(); handleWhatsAppBooking(); }}
                  className="bg-[#25D366] hover:bg-[#20ba5a] text-white w-11 h-11 flex items-center justify-center rounded-sm transition-colors"
                  title="Book via WhatsApp"
                >
                  <MessageCircle size={18} />
                </a>

                <a
                  href={`tel:${HOTEL.phonePrimary.replace(/\s+/g, '')}`}
                  className="border border-[#C5A880]/50 hover:border-[#C5A880] hover:bg-[#C5A880]/10 text-[#C5A880] w-11 h-11 flex items-center justify-center rounded-sm transition-colors"
                  title="Call Hotel"
                >
                  <Phone size={18} />
                </a>
              </div>
            </div>

            {/* MOBILE WIDGET (COLLAPSIBLE BOTTOM SHEET) */}
            <div className="md:hidden bg-[#121212]/95 border border-[#C5A880]/30 shadow-2xl rounded-lg overflow-hidden flex flex-col transition-all duration-300">
              
              {/* Condensed Header */}
              <div 
                onClick={() => setIsMobileExpanded(!isMobileExpanded)}
                className="px-4 py-3 flex items-center justify-between cursor-pointer border-b border-white/5"
              >
                <div>
                  <h4 className="text-white text-xs font-serif tracking-wider font-semibold">Reserve Your Stay</h4>
                  <p className="text-[#C5A880] text-[9px] uppercase tracking-widest mt-0.5">Best Rate Guaranteed</p>
                </div>
                <div className="flex items-center space-x-3">
                  <button className="bg-[#C5A880] text-[#121212] text-[9px] uppercase tracking-wider font-semibold px-4 py-1.5 rounded-sm">
                    Book Now
                  </button>
                  <div className="text-[#C5A880]">
                    {isMobileExpanded ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
                  </div>
                </div>
              </div>

              {/* Expanded Form Fields */}
              <AnimatePresence>
                {isMobileExpanded && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    exit={{ height: 0 }}
                    className="overflow-hidden bg-[#181818]"
                  >
                    <div className="p-4 space-y-3.5">
                      <div className="grid grid-cols-2 gap-3">
                        {/* Check In */}
                        <div onClick={() => handleContainerClick('checkin-input-mobile')}>
                          <label className="block text-[8px] uppercase tracking-widest text-[#C5A880] mb-1 font-semibold">Check In</label>
                          <input
                            id="checkin-input-mobile"
                            type="date"
                            value={checkIn}
                            onClick={(e) => e.stopPropagation()}
                            onChange={(e) => setCheckIn(e.target.value)}
                            className="bg-[#121212] border border-white/10 rounded-sm text-xs text-white outline-none w-full p-2.5"
                          />
                        </div>
                        {/* Check Out */}
                        <div onClick={() => handleContainerClick('checkout-input-mobile')}>
                          <label className="block text-[8px] uppercase tracking-widest text-[#C5A880] mb-1 font-semibold">Check Out</label>
                          <input
                            id="checkout-input-mobile"
                            type="date"
                            value={checkOut}
                            onClick={(e) => e.stopPropagation()}
                            onChange={(e) => setCheckOut(e.target.value)}
                            className="bg-[#121212] border border-white/10 rounded-sm text-xs text-white outline-none w-full p-2.5"
                          />
                        </div>
                      </div>

                      {/* Guests */}
                      <div>
                        <label className="block text-[8px] uppercase tracking-widest text-[#C5A880] mb-1 font-semibold">Guests</label>
                        <select
                          value={guests}
                          onChange={(e) => setGuests(e.target.value)}
                          className="bg-[#121212] border border-white/10 rounded-sm text-xs text-white outline-none w-full p-2.5"
                        >
                          <option value="1 Adult">1 Adult</option>
                          <option value="2 Adults">2 Adults</option>
                          <option value="Family (4)">Family (4)</option>
                          <option value="Family (6)">Family (6)</option>
                          <option value="Group">Group</option>
                        </select>
                      </div>

                      {/* Buttons */}
                      <div className="grid grid-cols-3 gap-2 pt-2">
                        <button
                          onClick={handleCheckAvailability}
                          className="col-span-1 bg-[#C5A880] text-[#121212] text-[9px] uppercase tracking-widest font-semibold py-3 rounded-sm text-center"
                        >
                          Check
                        </button>
                        
                        <button
                          onClick={handleWhatsAppBooking}
                          className="col-span-1 bg-[#25D366] text-white text-[9px] uppercase tracking-widest font-semibold py-3 rounded-sm flex items-center justify-center space-x-1.5"
                        >
                          <MessageCircle size={12} />
                          <span>WhatsApp</span>
                        </button>

                        <a
                          href={`tel:${HOTEL.phonePrimary.replace(/\s+/g, '')}`}
                          className="col-span-1 border border-[#C5A880] text-[#C5A880] text-[9px] uppercase tracking-widest font-semibold py-3 rounded-sm flex items-center justify-center space-x-1.5"
                        >
                          <Phone size={12} />
                          <span>Call</span>
                        </a>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
