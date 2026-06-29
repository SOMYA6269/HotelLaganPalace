import { useState } from 'react';
import { MapPin, Train, Plane, Navigation, Compass, ExternalLink, Copy, Phone, MessageCircle, Check } from 'lucide-react';
import { HOTEL, ATTRACTIONS_DATA } from '../../constants/hotelData';
import { RevealText } from '../ui/RevealText';

export const MapSection = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(HOTEL.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const mapQuery = encodeURIComponent("Hotel Lagan Palace, 6, Main Railway Station Road, Adarsh Nagar, Dewas, Madhya Pradesh 455001");
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;

  return (
    <section id="location" className="py-24 md:py-36 bg-[#121212] text-white border-t border-white/5 scroll-mt-20">
      <div className="max-w-[1400px] mx-auto px-6 md:px-16">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Location details and distances */}
          <div className="lg:col-span-5">
            <RevealText>
              <p className="text-[#C5A880] text-[10px] md:text-xs tracking-[0.3em] uppercase mb-4">Location & Access</p>
            </RevealText>
            <RevealText delay={0.1}>
              <h2 className="font-serif text-3xl md:text-5xl leading-tight mb-8">Arriving at <br />Lagan Palace</h2>
            </RevealText>
            
            <p className="text-white/60 font-light text-sm md:text-base mb-10 leading-relaxed">
              Situated on Main Railway Station Road in Dewas, we offer unparalleled proximity to transit links, local commercial hubs, and holy pilgrimage destinations.
            </p>

            <div className="space-y-6">
              {ATTRACTIONS_DATA.map((item, idx) => (
                <div key={idx} className="flex items-start space-x-4 border-b border-white/5 pb-4">
                  <div className="text-[#C5A880] mt-1">
                    {item.name.toLowerCase().includes('station') ? (
                      <Train size={18} />
                    ) : item.name.toLowerCase().includes('airport') ? (
                      <Plane size={18} />
                    ) : item.name.toLowerCase().includes('temple') || item.name.toLowerCase().includes('ujjain') ? (
                      <Compass size={18} />
                    ) : (
                      <MapPin size={18} />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-baseline mb-1">
                      <h4 className="font-serif text-sm md:text-base font-medium">{item.name}</h4>
                      <span className="text-xs text-[#C5A880] font-semibold whitespace-nowrap ml-4">{item.distance}</span>
                    </div>
                    <p className="text-xs text-white/40 font-light">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Google Map Iframe & Actions */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            <div className="h-[350px] md:h-[450px] relative overflow-hidden border border-white/10 rounded-sm">
              <iframe
                title="Hotel Lagan Palace Google Map"
                src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3674.697424696016!2d76.0572113!3d22.9678!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3963f684cf05c6d3%3A0xe54e60126ff52eb9!2sHotel%20Lagan%20Palace!5e0!3m2!1sen!2sin!4v1719585698425!5m2!1sen!2sin`}
                className="w-full h-full border-0 grayscale invert opacity-75 contrast-125 focus:outline-none"
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

            {/* Premium Control panel */}
            <div className="bg-[#1a1a1a] border border-white/10 rounded-sm p-6">
              <div className="flex items-start space-x-3 mb-6">
                <MapPin className="text-[#C5A880] mt-1 flex-shrink-0" size={18} />
                <div>
                  <h4 className="font-serif text-white font-medium text-sm md:text-base">Hotel Lagan Palace</h4>
                  <p className="text-xs text-white/50 leading-relaxed font-light mt-1">{HOTEL.address}</p>
                </div>
              </div>

              {/* Action Buttons Grid */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                <a 
                  href={googleMapsUrl}
                  target="_blank" 
                  rel="noreferrer"
                  className="flex flex-col items-center justify-center p-3 border border-[#C5A880]/30 hover:border-[#C5A880] rounded-sm text-center transition-colors group"
                >
                  <Navigation size={16} className="text-[#C5A880] mb-2 group-hover:scale-110 transition-transform" />
                  <span className="text-[9px] uppercase tracking-wider text-white/80">Open Map</span>
                </a>
                
                <a 
                  href={directionsUrl}
                  target="_blank" 
                  rel="noreferrer"
                  className="flex flex-col items-center justify-center p-3 border border-[#C5A880]/30 hover:border-[#C5A880] rounded-sm text-center transition-colors group"
                >
                  <ExternalLink size={16} className="text-[#C5A880] mb-2 group-hover:scale-110 transition-transform" />
                  <span className="text-[9px] uppercase tracking-wider text-white/80">Directions</span>
                </a>

                <button 
                  onClick={handleCopyAddress}
                  className="flex flex-col items-center justify-center p-3 border border-[#C5A880]/30 hover:border-[#C5A880] rounded-sm text-center transition-colors group"
                >
                  {copied ? (
                    <Check size={16} className="text-green-500 mb-2" />
                  ) : (
                    <Copy size={16} className="text-[#C5A880] mb-2 group-hover:scale-110 transition-transform" />
                  )}
                  <span className="text-[9px] uppercase tracking-wider text-white/80">
                    {copied ? "Copied!" : "Copy Address"}
                  </span>
                </button>

                <a 
                  href={`tel:${HOTEL.phonePrimary.replace(/\s+/g, '')}`}
                  className="flex flex-col items-center justify-center p-3 border border-[#C5A880]/30 hover:border-[#C5A880] rounded-sm text-center transition-colors group"
                >
                  <Phone size={16} className="text-[#C5A880] mb-2 group-hover:scale-110 transition-transform" />
                  <span className="text-[9px] uppercase tracking-wider text-white/80">Call Hotel</span>
                </a>

                <a 
                  href={`https://wa.me/${HOTEL.whatsapp}`}
                  target="_blank" 
                  rel="noreferrer"
                  className="flex flex-col items-center justify-center p-3 border border-[#C5A880]/30 hover:border-[#C5A880] rounded-sm text-center transition-colors group col-span-2 md:col-span-1"
                >
                  <MessageCircle size={16} className="text-green-500 mb-2 group-hover:scale-110 transition-transform" />
                  <span className="text-[9px] uppercase tracking-wider text-white/80">WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

