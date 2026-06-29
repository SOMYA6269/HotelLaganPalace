import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

import { LoadingScreen } from './components/layout/LoadingScreen';
import { Navigation } from './components/layout/Navigation';
import { Footer } from './components/layout/Footer';

import { Hero } from './components/sections/Hero';
import { SignatureHospitality } from './components/sections/SignatureHospitality';
import { WhyChooseUs } from './components/sections/WhyChooseUs';
import { Accommodations } from './components/sections/Accommodations';
import { AmenitiesGrid } from './components/sections/AmenitiesGrid';
import { DiningExperience } from './components/sections/DiningExperience';
import { BanquetEvents } from './components/sections/BanquetEvents';
import { GuestJourney } from './components/sections/GuestJourney';
import { DiscoverDewas } from './components/sections/DiscoverDewas';
import { MapSection } from './components/sections/MapSection';
import { Gallery } from './components/sections/Gallery';
import { Reviews } from './components/sections/Reviews';
import { FAQs } from './components/sections/FAQs';

import { BookingInquiryModal } from './components/ui/BookingInquiryModal';
import { GlobalBookingWidget } from './components/ui/GlobalBookingWidget';
import { HOTEL } from './constants/hotelData';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [inquiryType, setInquiryType] = useState<'room' | 'event'>('room');
  const [inquirySelection, setInquirySelection] = useState('');
  const [inquiryDate, setInquiryDate] = useState('');
  const [inquiryGuests, setInquiryGuests] = useState('2');

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  const triggerInquiry = (type: 'room' | 'event' = 'room', selection: string = '', date: string = '', guests: string = '2') => {
    setInquiryType(type);
    setInquirySelection(selection);
    setInquiryDate(date);
    setInquiryGuests(guests);
    setIsInquiryOpen(true);
  };

  const handleCall = () => {
    window.location.href = `tel:${HOTEL.phonePrimary.replace(/\s+/g, '')}`;
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="relative bg-[#121212]"
        >
          <Navigation />

          {/* Section Orchestration */}
          <div id="hero"><Hero onBookClick={() => triggerInquiry('room')} /></div>
          <div id="hotel"><SignatureHospitality onInquiryClick={() => triggerInquiry('room')} /></div>
          <WhyChooseUs />
          <div id="rooms"><Accommodations onInquiryClick={triggerInquiry} onCallClick={handleCall} /></div>
          <AmenitiesGrid />
          <DiningExperience onInquiryClick={() => triggerInquiry('room')} />
          <BanquetEvents onInquiryClick={triggerInquiry} />
          <GuestJourney />
          <DiscoverDewas />
          <MapSection />
          <Gallery />
          <Reviews />
          <FAQs />
          <Footer />
          
          {/* Global Sticky Booking Widget */}
          <GlobalBookingWidget onInquiryClick={triggerInquiry} />

          {/* Floating WhatsApp for Desktop */}
          <a 
            href={`https://wa.me/${HOTEL.whatsapp}`}
            target="_blank" 
            rel="noreferrer"
            className="hidden md:flex fixed bottom-24 right-12 z-40 w-14 h-14 bg-[#121212] border border-[#C5A880] rounded-full items-center justify-center text-[#C5A880] hover:bg-[#C5A880] hover:text-[#121212] transition-all duration-300 shadow-2xl group"
          >
            <MessageCircle size={20} className="group-hover:scale-110 transition-transform" />
          </a>

          {/* Inquiry Overlay Drawer/Modal */}
          <AnimatePresence>
            {isInquiryOpen && (
              <BookingInquiryModal 
                isOpen={isInquiryOpen} 
                onClose={() => setIsInquiryOpen(false)} 
                initialType={inquiryType}
                roomName={inquirySelection}
                initialDate={inquiryDate}
                initialGuests={inquiryGuests}
              />
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </>
  );
}
