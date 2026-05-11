import type { EventDetails, ScheduleEvent, GalleryImage } from "../types";

export const eventDetails: EventDetails = {
  brideFirstName: "Harika",
  brideLastName: "Priyanka",
  groomFirstName: "Murali",
  groomLastName: "Krishna",
  weddingDate: "2026-05-07T10:00:00",
  coupleStory: `Our story began with a chance meeting at a mutual friend's Diwali celebration in 2022. 
  What started as a conversation about food turned into hours of laughter, shared dreams, and an 
  undeniable connection. After two years of adventures — from the mountains of Himachal to the 
  beaches of Goa — Arjun got down on one knee under the stars in Udaipur. 
  We said yes to forever, and now we invite you to celebrate with us.`,
  venue: {
    name: "Taj Falaknuma Palace",
    address: "23, Diplomatic Enclave, Chanakyapuri",
    city: "Hyderabad",
    state: "Telangana",
    phone: "+91 11 3933 1234",
    website: "https://www.theleela.com/en_us/hotels-in-new-delhi/",
    mapUrl: "https://maps.google.com/?q=The+Leela+Palace+New+Delhi",
    embedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.2!2d77.1855!3d28.5987!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM1JzU1LjMiTiA3N8KwMTEnMDcuOCJF!5e0!3m2!1sen!2sin!4v1234567890",
  },
  accommodation: {
    dates: "13th to 15th November 2026",
    discountCode: "Priya & Arjun Wedding",
  },
};

export const scheduleEvents: ScheduleEvent[] = [
  {
    id: "1",
    time: "9:00 AM",
    title: "Baraat Procession",
    description:
      "The groom arrives in a grand procession with family and friends, accompanied by dhol and music.",
    icon: "🎺",
    location: "Main Entrance, The Grand Leela Palace",
  },
  {
    id: "2",
    time: "10:00 AM",
    title: "Milni Ceremony",
    description:
      "The formal meeting of both families, exchanging garlands and blessings.",
    icon: "🌸",
    location: "Garden Courtyard",
  },
  {
    id: "3",
    time: "11:00 AM",
    title: "Wedding Ceremony",
    description:
      "The sacred Saat Pheras — seven vows taken around the holy fire, binding two souls together.",
    icon: "🔥",
    location: "Grand Mandap, Ballroom",
  },
  {
    id: "4",
    time: "1:30 PM",
    title: "Wedding Lunch",
    description:
      "A lavish spread of traditional and contemporary cuisine. Vegetarian and non-vegetarian options available.",
    icon: "🍽️",
    location: "The Leela Dining Hall",
  },
  {
    id: "5",
    time: "4:00 PM",
    title: "Vidaai",
    description:
      "An emotional farewell as the bride departs with her new family, marking the beginning of a new chapter.",
    icon: "🌺",
    location: "Main Entrance",
  },
  {
    id: "6",
    time: "7:00 PM",
    title: "Reception & Sangeet",
    description:
      "An evening of celebration, music, dance, and joy. Join us for the grand reception party.",
    icon: "✨",
    location: "Rooftop Terrace",
  },
];

export const galleryImages: GalleryImage[] = [
  {
    id: "1",
    url: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80",
    caption: "Our engagement day",
    category: "engagement",
  },
  {
    id: "2",
    url: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&q=80",
    caption: "Udaipur proposal",
    category: "engagement",
  },
  {
    id: "3",
    url: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&q=80",
    caption: "Pre-wedding shoot",
    category: "pre-wedding",
  },
  {
    id: "4",
    url: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=800&q=80",
    caption: "Golden hour together",
    category: "pre-wedding",
  },
  {
    id: "5",
    url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80",
    caption: "Mehendi ceremony",
    category: "pre-wedding",
  },
  {
    id: "6",
    url: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80",
    caption: "Sangeet night",
    category: "pre-wedding",
  },
];

export const siteConfig = {
  instagramUrl: "https://instagram.com/shaadi.platform",
  email: "wedding@priyaarjun.com",
  phone: "+91 98765 43210",
  pricingFrom: "₹4,999",
  deliveryTime: "48 hours",
};

export const PACKAGES = [
  {
    name: "Silver",
    price: "₹4,999",
    tagline: "Perfect start",
    color: "from-[#8a9bb0] to-[#6b7d8f]",
    border: "border-[#8a9bb0]/40",
    features: [
      "Beautiful invitation website",
      "Countdown timer",
      "Event schedule page",
      "RSVP form",
      "Mobile responsive",
      "30-day hosting",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Gold",
    price: "₹9,999",
    tagline: "Most popular",
    color: "from-[#c9a96e] to-[#f5d78e]",
    border: "border-[#c9a96e]/60",
    features: [
      "Everything in Silver",
      "Photo gallery (50 photos)",
      "Venue map & directions",
      "Our Story page",
      "Custom domain name",
      "1-year hosting",
      "WhatsApp share link",
    ],
    cta: "Get Gold",
    popular: true,
  },
  {
    name: "Platinum",
    price: "₹18,999",
    tagline: "Royal experience",
    color: "from-[#e8e0f0] to-[#c9b8e8]",
    border: "border-[#c9b8e8]/50",
    features: [
      "Everything in Gold",
      "Unlimited photos",
      "Video background hero",
      "Live streaming link",
      "Guest messaging board",
      "Admin dashboard",
      "Priority support",
      "2-year hosting",
    ],
    cta: "Go Platinum",
    popular: false,
  },
];

export const TESTIMONIALS = [
  {
    name: "Sneha & Rahul",
    location: "Mumbai",
    text: "Our guests were blown away! Everyone kept asking how we made such a beautiful website. Worth every rupee.",
    stars: 5,
    img: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=100&q=80",
  },
  {
    name: "Ananya & Vikram",
    location: "Bangalore",
    text: "The RSVP feature saved us so much time. No more calling 200 people! The design is absolutely stunning.",
    stars: 5,
    img: "https://images.unsplash.com/photo-1520852329223-9eb37312763d?w=100&q=80",
  },
  {
    name: "Pooja & Sameer",
    location: "Delhi",
    text: "The interactive map and schedule were so helpful for our destination wedding. Highly recommend Shaadi Platform!",
    stars: 5,
    img: "https://images.unsplash.com/photo-1537367686733-f9c7999580fc?w=100&q=80",
  },
];
