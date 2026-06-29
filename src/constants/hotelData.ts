import homeImg from '../assets/Home_enhanced.png';
import acroomImg from '../assets/acroom_hd.jpg';
import heroImg from '../assets/hero.png';
import outdoorImg from '../assets/outdoor_hd.png';
import room3Img from '../assets/room3_hd.jpg';
import room4Img from '../assets/room4_hd.jpg';
import room2Img from '../assets/room2_hd.jpg';
import wholeRoomImg from '../assets/Wholeroom.avif';

export const HOTEL = {
  name: "HOTEL LAGAN PALACE",
  tagline: "Where Comfort Meets Luxury in Dewas",
  phonePrimary: "+91 98277 98456",
  phoneSecondary: "+91 97520 91238",
  whatsapp: "919827798456",
  address: "6, Main Railway Station Road, Adarsh Nagar, Itawa, Dewas, Madhya Pradesh 455001",
  email: "reservations@laganpalace.com",
  coordinates: {
    lat: 22.9678,
    lng: 76.0594
  }
};

export const IMAGES = {
  hero: homeImg, // Main hero & exterior facade
  lobby: room4Img, // Lobby/reception (room4_hd.jpg - real photo)
  roomStandard: room2Img, // Standard Room
  roomDeluxe: acroomImg, // Deluxe Room
  roomFamily: room3Img, // Family Room
  dining: outdoorImg, // Dining & Catering Services (mapped to outdoor as requested)
  banquet: wholeRoomImg, // Banquet Hall (mapped to wholeroom as requested)
  parking: outdoorImg, // Parking area
  garden: outdoorImg, // Garden/open area
  culture: outdoorImg, // Attractions
  journey: outdoorImg,
  heroAlternate: heroImg,
  wholeRoom: wholeRoomImg,
  room4: room4Img
};

export const STANDARD_ROOMS = [
  {
    id: "standard-non-ac",
    name: "Standard Non-AC Room",
    description: "Well-ventilated and spacious, featuring comfortable double bedding, clean private bathrooms, high-velocity ceiling fans, and essential amenities for a pleasant stay.",
    size: "220 sq.ft",
    occupancy: "2 Guests",
    price: "Starting from ₹1,200/night",
    gallery: [room2Img, room4Img],
    amenities: ["Ceiling Fan", "Free High-Speed WiFi", "LED TV with Cable", "Clean Linens", "24/7 Room Service", "Private Modern Bathroom"],
    familySuitability: "Ideal for budget-conscious solo travelers and couples."
  }
];

export const DELUXE_ROOMS = [
  {
    id: "deluxe-ac",
    name: "Deluxe AC Room",
    description: "Fully air-conditioned room offering modern styling, plush double mattress, writing desk, flat-screen TV, and temperature control settings for ultimate comfort.",
    size: "260 sq.ft",
    occupancy: "2 Guests",
    price: "Starting from ₹1,800/night",
    gallery: [acroomImg, wholeRoomImg],
    amenities: ["Air Conditioning", "Free High-Speed WiFi", "LED TV", "Premium Linens", "24/7 Room Service", "Attached Shower"],
    familySuitability: "Perfect choice for corporate business executives and couples."
  }
];

export const FAMILY_ROOMS = [
  {
    id: "family-suite",
    name: "Royal Family AC Suite",
    description: "Spacious luxury multi-bed layout with full air-conditioning. Features elegant setting, lounge sofas, and comprehensive services to accommodate families comfortably.",
    size: "400 sq.ft",
    occupancy: "4 Guests + 2 Children",
    price: "Starting from ₹3,200/night",
    gallery: [room3Img, room4Img],
    amenities: ["Dual Air Conditioners", "Free High-Speed WiFi", "Comfortable Sofa Seating", "LED TV", "24/7 Room Service", "Spacious Family Bathroom"],
    familySuitability: "Highly recommended for families on pilgrimage or group stays."
  }
];

export const AMENITIES_LIST = [
  { title: "Air Conditioned Rooms", desc: "Available in all our Deluxe and Family suite classes.", icon: "Wind" },
  { title: "Free WiFi", desc: "Enjoy uninterrupted high-speed internet access.", icon: "Wifi" },
  { title: "Free Parking", desc: "Ample secure parking space inside hotel premises.", icon: "Car" },
  { title: "Dining & Catering", desc: "Local delicacies and customized party menus.", icon: "UtensilsCrossed" },
  { title: "Room Service", desc: "Enjoy prompt, high-end hospitality in your room.", icon: "ConciergeBell" },
  { title: "Family Stays", desc: "Specially designed large suites for pilgrim groups.", icon: "Users" },
  { title: "Marriage Bookings", desc: "Grand venues and decor support for wedding ceremonies.", icon: "Heart" },
  { title: "Birthday Events", desc: "Fun party decorations, music, and buffet layouts.", icon: "Cake" },
  { title: "Corporate Gatherings", desc: "Ideal halls for business events and conferences.", icon: "Briefcase" },
  { title: "24/7 Front Desk", desc: "Dedicated hospitality reception at any hour.", icon: "Clock" },
  { title: "Prime Location", desc: "Situated right on Main Railway Station Road, Dewas.", icon: "MapPin" },
  { title: "Railway Access", desc: "Under a 4-minute walk from Dewas Junction.", icon: "Train" }
];

export const ATTRACTIONS_DATA = [
  { name: "Dewas Junction Railway Station", distance: "4 mins walk", desc: "Immediate access for direct arrivals and departures." },
  { name: "Chamunda Mata Temple (Dewas Tekri)", distance: "1.5 km", desc: "Famed hilltop temple and major spiritual landmark." },
  { name: "Ujjain (Mahakaleshwar Temple)", distance: "37 km", desc: "Famous Jyotirlinga pilgrimage city, easily accessible." },
  { name: "Devi Ahilyabai Holkar Airport, Indore", distance: "43 km", desc: "Nearest airport connecting Dewas to major cities." }
];

export const EVENTS_DATA = [
  {
    title: "Marriage Functions",
    desc: "Create beautiful wedding memories with premium stage decor, luxury lighting arrangements, and full catering support.",
    capacity: "Up to 300 guests"
  },
  {
    title: "Birthday Celebrations",
    desc: "Celebrate special milestones with customizable theme decorations, music systems, and custom menus.",
    capacity: "Up to 150 guests"
  },
  {
    title: "Corporate Meetings",
    desc: "Host professional presentations, seminars, and product launches with high-speed internet and AV equipment setups.",
    capacity: "Up to 100 guests"
  },
  {
    title: "Family Events",
    desc: "Perfect venue for anniversaries, engagements, and private dinners with specialized menu packages.",
    capacity: "Up to 200 guests"
  }
];

export const REVIEWS_DATA = [
  { source: "MakeMyTrip", text: "Extremely clean rooms, very cooperative staff, and perfect location right next to Dewas Junction railway station." },
  { source: "JustDial", text: "Excellent banquet halls for marriage functions, birthday celebrations, and corporate events. Friendly service." },
  { source: "TripAdvisor", text: "Perfect stay for families visiting the Chamunda Mata Tekri temple. Comfortable AC rooms and great value." },
  { source: "JustDial", text: "Very good in-house restaurant serving tasty traditional food. Clean parking and 24x7 service." }
];

export const FAQ_DATA = [
  {
    q: "How far is Hotel Lagan Palace from Dewas Junction Railway Station?",
    a: "We are located at 6, Main Railway Station Road, which is approximately a 4-minute walk from the station exit."
  },
  {
    q: "Do you have air conditioning and room service?",
    a: "Yes, all our Deluxe Rooms and Family Suites are fully air-conditioned, and we offer 24/7 room service."
  },
  {
    q: "Can we book your venue for weddings or events?",
    a: "Yes, we host marriage functions, birthday parties, corporate conferences, and family events, including complete in-house catering."
  },
  {
    q: "What is the distance to Chamunda Mata Temple (Dewas Tekri)?",
    a: "The temple is located approximately 1.5 km from the hotel. Transport is easily available at our doorstep."
  },
  {
    q: "Is there private parking available on site?",
    a: "Yes, we provide secure, free private parking inside the hotel premises for all staying guests."
  }
];
