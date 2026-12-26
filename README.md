# Demo Dental Clinic — WebMuseHub Dental Clinic Landing Page

A high-converting, luxury healthcare landing page built with semantic HTML5, modern CSS3, Vanilla JavaScript, GSAP + ScrollTrigger, Lenis, and Lucide Icons. Designed by **WebMuseHub** for dental clinics across Hubli–Dharwad, Karnataka.

## File Structure
```text
├── index.html          # Semantic structure, interactive modals, booking form & SEO tags
├── style.css           # Responsive design system, glassmorphism, bento grid & animations
├── config.js           # Centralized 5-minute clinic rebranding & asset configuration
├── i18n.js             # Kannada, Hindi & Marathi translations and language switching
├── script.js           # Hydration engine, GSAP choreography, sliders, lightbox & WhatsApp flow
├── assets/             # Local clinic media & custom emblem SVG
└── README.md           # Setup, customization & deployment instructions
```

## 1. Running Locally
- **VS Code:** Open the folder in VS Code and click **Go Live** (Live Server extension).
- **Terminal:** Run `npx serve .` or `python3 -m http.server 8080` and open `http://localhost:8080`.

## 2. Customizing Clinic Details (Under 5 Minutes)
Open `config.js` and update `CLINIC_CONFIG`:
- `clinicName`, `shortName`, `tagline`, `city`
- `dentist.name`, `dentist.qualifications`, `dentist.registrationNo`, `dentist.bio`
- `treatmentRates` (prices shown in the Treatment rates section)
- `CLINIC_PHONE` (top of the file), `contact.email`, `contact.address`, `openingHours`
- `contact.googleMapsEmbedUrl`, `contact.googleMapsDirectionsUrl`

## 3. Replacing Images
1. Save optimized `.webp` photographs inside `assets/`.
2. Point `CLINIC_CONFIG.images` and `CLINIC_CONFIG.dentist.photo` in `config.js` to `./assets/<filename>.webp`.

## 4. Configuring WhatsApp Booking
Set `CLINIC_PHONE` at the top of `config.js` in international format without `+` or spaces (e.g., `"919845012345"`). It is used for every Call and WhatsApp link. Form submissions validate inputs, format a WhatsApp request message, open WhatsApp, and clearly explain that confirmation happens upon clinic reply.

## 5. Updating Brand Colors
Edit `CLINIC_CONFIG.colors` (`primary`, `secondary`, `accentSoft`, `surface`, `surfaceAlt`) in `config.js`.

## 6. Deploying to Vercel, Netlify, or Cloudflare Pages
Deploy the project folder directly with **no build command** and output directory set to `./` (or root).

## 7. Disabling Demo Mode After Client Approval
Set `demoMode: false` in `config.js` after replacing placeholder clinic/dentist details and verifying live assets. This hides the showcase banner and demo tags and switches `<meta name="robots">` from `noindex, nofollow` to `index, follow`.

## 8. Languages
The site is available in English, Kannada, Hindi and Marathi. Translations live in `i18n.js`, keyed by the English text: if you change English text anywhere, update its key there too, otherwise that text stays in English. Link directly to a language with `?lang=kn`, `?lang=hi` or `?lang=mr`.
