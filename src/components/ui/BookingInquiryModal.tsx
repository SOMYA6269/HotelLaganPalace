import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Phone, MessageSquare } from 'lucide-react';
import { HOTEL } from '../../constants/hotelData';

interface BookingInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialType?: 'room' | 'event';
  roomName?: string;
  initialDate?: string;
  initialGuests?: string;
}

export const BookingInquiryModal = ({ 
  isOpen, 
  onClose, 
  initialType = 'room', 
  roomName = '',
  initialDate = '',
  initialGuests = '2'
}: BookingInquiryModalProps) => {
  const [inquiryType, setInquiryType] = useState<'room' | 'event'>(initialType);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedOption, setSelectedOption] = useState(roomName || (inquiryType === 'room' ? 'Premium AC Room' : 'Marriage Function'));
  const [date, setDate] = useState(initialDate);
  const [guests, setGuests] = useState(initialGuests);
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const handleSubmitWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      alert("Please fill in your Name and Phone Number.");
      return;
    }
    const message = `Hello Hotel Lagan Palace, I would like to make an inquiry:\n\n*Name*: ${name}\n*Phone*: ${phone}\n*Type*: ${inquiryType === 'room' ? 'Room Booking' : 'Event Booking'}\n*Selection*: ${selectedOption}\n*Date*: ${date || 'TBD'}\n*Guests*: ${guests}\n*Notes*: ${notes || 'None'}`;
    const url = `https://wa.me/${HOTEL.whatsapp}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
      />

      {/* Content Container */}
      <motion.div 
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 50, scale: 0.95 }}
        transition={{ type: "spring", duration: 0.5 }}
        className="relative bg-[#121212] border border-[#C5A880]/30 w-full max-w-lg p-6 md:p-8 rounded-sm shadow-2xl text-white overflow-y-auto max-h-[90vh]"
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors"
        >
          <X size={24} strokeWidth={1.5} />
        </button>

        <h3 className="font-serif text-2xl md:text-3xl text-[#C5A880] mb-6 tracking-wide text-center">
          RESERVATION INQUIRY
        </h3>

        {/* Tab Selection */}
        <div className="flex border-b border-white/10 mb-6">
          <button 
            type="button"
            onClick={() => { setInquiryType('room'); setSelectedOption('Premium AC Room'); }}
            className={`flex-1 pb-3 text-xs uppercase tracking-widest transition-all ${inquiryType === 'room' ? 'text-[#C5A880] border-b-2 border-[#C5A880]' : 'text-white/40'}`}
          >
            Room Stay
          </button>
          <button 
            type="button"
            onClick={() => { setInquiryType('event'); setSelectedOption('Marriage Function'); }}
            className={`flex-1 pb-3 text-xs uppercase tracking-widest transition-all ${inquiryType === 'event' ? 'text-[#C5A880] border-b-2 border-[#C5A880]' : 'text-white/40'}`}
          >
            Banquet & Events
          </button>
        </div>

        <form onSubmit={handleSubmitWhatsApp} className="space-y-4">
          <div>
            <label className="block text-[9px] uppercase tracking-widest text-white/40 mb-1">Your Name *</label>
            <input 
              type="text" 
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter name"
              className="w-full bg-white/5 border border-white/10 px-4 py-2.5 text-sm rounded-sm outline-none focus:border-[#C5A880] text-white font-light"
            />
          </div>

          <div>
            <label className="block text-[9px] uppercase tracking-widest text-white/40 mb-1">Phone Number *</label>
            <input 
              type="tel" 
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter phone number"
              className="w-full bg-white/5 border border-white/10 px-4 py-2.5 text-sm rounded-sm outline-none focus:border-[#C5A880] text-white font-light"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[9px] uppercase tracking-widest text-white/40 mb-1">
                {inquiryType === 'room' ? 'Room Category' : 'Event Type'}
              </label>
              <select
                value={selectedOption}
                onChange={(e) => setSelectedOption(e.target.value)}
                className="w-full bg-white/5 border border-white/10 px-3 py-2.5 text-xs rounded-sm outline-none focus:border-[#C5A880] text-white font-light"
              >
                {inquiryType === 'room' ? (
                  <>
                    <option value="Premium AC Room" className="bg-[#121212]">Premium AC Room</option>
                    <option value="Family Stay Suite" className="bg-[#121212]">Family Stay Suite</option>
                  </>
                ) : (
                  <>
                    <option value="Marriage Function" className="bg-[#121212]">Marriage Function</option>
                    <option value="Birthday Celebration" className="bg-[#121212]">Birthday Celebration</option>
                    <option value="Corporate Event" className="bg-[#121212]">Corporate Meeting</option>
                    <option value="Family Gathering" className="bg-[#121212]">Family Gathering</option>
                  </>
                )}
              </select>
            </div>

            <div>
              <label className="block text-[9px] uppercase tracking-widest text-white/40 mb-1">Preferred Date</label>
              <input 
                type="date" 
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-white/5 border border-white/10 px-3 py-2 text-xs rounded-sm outline-none focus:border-[#C5A880] text-white font-light"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[9px] uppercase tracking-widest text-white/40 mb-1">GuestsCount</label>
              <input 
                type="number" 
                min="1"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full bg-white/5 border border-white/10 px-4 py-2 text-sm rounded-sm outline-none focus:border-[#C5A880] text-white font-light"
              />
            </div>

            <div className="flex flex-col justify-end">
              <a 
                href={`tel:${HOTEL.phonePrimary.replace(/\s+/g, '')}`}
                className="flex items-center justify-center space-x-2 bg-white/5 border border-white/10 h-10 hover:bg-white/10 transition-colors text-xs uppercase tracking-widest rounded-sm"
              >
                <Phone size={14} className="text-[#C5A880]" />
                <span>Call Now</span>
              </a>
            </div>
          </div>

          <div>
            <label className="block text-[9px] uppercase tracking-widest text-white/40 mb-1">Additional Notes</label>
            <textarea 
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Describe event details or room request..."
              className="w-full bg-white/5 border border-white/10 px-4 py-2 text-xs rounded-sm outline-none focus:border-[#C5A880] text-white font-light resize-none"
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-[#C5A880] text-[#121212] py-3.5 text-xs uppercase tracking-widest font-medium hover:bg-white transition-colors duration-500 rounded-sm flex items-center justify-center space-x-2 mt-4"
          >
            <MessageSquare size={16} />
            <span>Submit via WhatsApp</span>
          </button>
        </form>
      </motion.div>
    </div>
  );
};
