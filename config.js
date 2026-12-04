/**
 * Pearl Dental & Smile Care — Centralized Clinic Configuration
 * Designed & Developed by WebMuseHub (Hubli–Dharwad, Karnataka)
 *
 * Edit this single file to rebrand the entire website for a new dental clinic in under 5 minutes.
 */

const CLINIC_CONFIG = {
  // 1. Demo Mode Control (Adds clear demo disclaimers & sets meta robots to noindex)
  demoMode: true,

  // 2. Core Clinic Identity
  clinicName: "Pearl Dental & Smile Care",
  shortName: "Pearl Dental",
  tagline: "Precision Dental Care & Aesthetic Dentistry in Hubballi",
  city: "Hubballi, Karnataka",

  // 3. Brand Palette (Automatically injects into CSS Custom Properties)
  colors: {
    primary: "#0B2545",      // Deep Clinical Navy
    secondary: "#0D9488",    // Medical Teal
    accentSoft: "#E0F2FE",   // Soft Clinical Sky Blue
    surface: "#FFFFFF",      // Pure White
    surfaceAlt: "#F8FAFC"    // Subtle Ice Gray
  },

  // 4. Dentist Profile (Clearly marked as placeholders when demoMode is true)
  dentist: {
    name: "Dr. [Dentist Name Placeholder], BDS, MDS",
    qualifications: "[Qualification Placeholder — e.g., MDS in Prosthodontics & Implantology]",
    registrationNo: "[KSDC Reg. No. Placeholder]",
    specialization: "Restorative, Cosmetic & Preventive Dentistry",
    bio: "Dedicated to evidence-based, minimally invasive dental care. Our clinical philosophy prioritizes patient comfort, transparent treatment planning, and long-term oral health over rushed procedures.",
    photo: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=900&q=80"
  },

  // 5. Contact & WhatsApp Integration (Use international format without '+' for WhatsApp)
  contact: {
    phoneDisplay: "+91 98450 00000",
    phoneHref: "tel:+919845000000",
    whatsappNumber: "917892489273",
    email: "care@pearldentalhubballi.example.com",
    address: "2nd Floor, Vidya Nagar Main Road, Near BVB Campus, Hubballi, Karnataka 580031",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3847.456789012345!2d75.1213!3d15.3647!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb8d7356f000001%3A0x123456789abcdef!2sVidya%20Nagar%2C%20Hubballi%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700000000000",
    googleMapsDirectionsUrl: "https://maps.google.com/?q=Vidya+Nagar+Hubballi+Karnataka"
  },

  // 6. Operating Hours
  openingHours: {
    weekdays: "Mon – Sat: 10:00 AM – 2:00 PM & 5:00 PM – 8:30 PM",
    sunday: "Sunday: By Prior Appointment Only",
    shortStatus: "Open Today • 10:00 AM – 8:30 PM"
  },

  // 7. Social Links
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com"
  },

  // 8. SEO Metadata
  seo: {
    title: "Pearl Dental & Smile Care | Modern Dental Clinic in Hubballi, Karnataka",
    description: "Experience personalized dental care, painless root canal treatments, implants, and cosmetic dentistry at Pearl Dental & Smile Care in Hubballi."
  },

  // 9. High-Resolution Clinical Photography (Replace with local ./assets/ paths for production)
  images: {
    heroMain: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1400&q=85",
    aboutClinic: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80",
    beforeSmile: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1100&q=80",
    afterSmile: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1100&q=80",
    treatments: {
      general: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80",
      rootCanal: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80",
      implants: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=800&q=80",
      whitening: "https://images.unsplash.com/photo-1588776813677-77aaf5595b83?auto=format&fit=crop&w=800&q=80",
      orthodontics: "https://images.unsplash.com/photo-1593022356769-11f762e25ed9?auto=format&fit=crop&w=800&q=80",
      cosmetic: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=800&q=80",
      pediatric: "https://images.unsplash.com/photo-1588776814546-daab30f310ce?auto=format&fit=crop&w=800&q=80",
      cleaning: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80"
    },
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=80",
        category: "Reception Lounge",
        caption: "Calm, minimalist patient reception and consultation lobby"
      },
      {
        src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1000&q=80",
        category: "Treatment Suite",
        caption: "Ergonomic dental operatory equipped with digital imaging"
      },
      {
        src: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1000&q=80",
        category: "Dental Equipment",
        caption: "Precision diagnostic and sterilization instruments"
      },
      {
        src: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1000&q=80",
        category: "Clinic Interiors",
        caption: "Hygienic clinical environment designed for patient comfort"
      },
      {
        src: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1000&q=80",
        category: "Dental Consultation",
        caption: "One-on-one digital treatment walkthrough and diagnosis"
      }
    ]
  }
};
