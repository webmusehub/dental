/**
 * Demo Dental Clinic — Centralized Clinic Configuration
 * Designed & Developed by WebMuseHub (Hubli–Dharwad, Karnataka)
 *
 * Edit this single file to rebrand the entire website for a new dental clinic in under 5 minutes.
 */

// Clinic phone number for every Call and WhatsApp link: country code + 10 digits, no "+" or spaces.
// Change it here to update the whole site.
const CLINIC_PHONE = "917892489273";

const CLINIC_CONFIG = {
  // 1. Demo Mode Control (Adds clear demo disclaimers & sets meta robots to noindex)
  demoMode: true,

  // 2. Core Clinic Identity
  clinicName: "Demo Dental Clinic",
  shortName: "Demo Dental",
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
    phoneDisplay: `+${CLINIC_PHONE.slice(0, 2)} ${CLINIC_PHONE.slice(2, 7)} ${CLINIC_PHONE.slice(7)}`,
    phoneHref: `tel:+${CLINIC_PHONE}`,
    whatsappNumber: CLINIC_PHONE,
    email: "care@demodentalclinic.example.com",
    address: "Your clinic address here",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3847.456789012345!2d75.1213!3d15.3647!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb8d7356f000001%3A0x123456789abcdef!2sVidya%20Nagar%2C%20Hubballi%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700000000000",
    googleMapsDirectionsUrl: "https://maps.google.com/?q=Vidya+Nagar+Hubballi+Karnataka"
  },

  // 6. Operating Hours
  openingHours: {
    weekdays: "Mon – Sat: 10:00 AM – 2:00 PM & 5:00 PM – 8:30 PM",
    sunday: "Sunday: By Prior Appointment Only",
    // Drives the live Open/Closed status (24-hour India time; days: 0 = Sunday … 6 = Saturday)
    openDays: [1, 2, 3, 4, 5, 6],
    sessions: [
      { open: "10:00", close: "14:00" },
      { open: "17:00", close: "20:30" }
    ]
  },

  // 7. Social Links
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com"
  },

  // 8. SEO Metadata
  seo: {
    title: "Demo Dental Clinic | Modern Dental Clinic in Hubballi, Karnataka",
    description: "Experience personalized dental care, painless root canal treatments, implants, and cosmetic dentistry at Demo Dental Clinic in Hubballi."
  },

  // Treatment rates (replace the blanks with real prices, e.g. "₹ 500")
  treatmentRates: [
    { name: "General Dentistry Consultation", price: "₹ ____" },
    { name: "Root Canal Treatment", price: "₹ ____" },
    { name: "Dental Implants", price: "₹ ____" },
    { name: "Teeth Whitening", price: "₹ ____" },
    { name: "Orthodontics & Braces", price: "₹ ____" },
    { name: "Cosmetic Dentistry", price: "₹ ____" },
    { name: "Pediatric Dentistry", price: "₹ ____" },
    { name: "Dental Cleaning & Scaling", price: "₹ ____" }
  ],

  // 9. High-Resolution Clinical Photography (Replace with local ./assets/ paths for production)
  images: {
    heroMain: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1400&q=85",
    aboutClinic: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80",
    beforeSmile: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1100&q=80",
    afterSmile: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1100&q=80",
    treatments: {
      general: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80",
      rootCanal: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=800&q=80",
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
