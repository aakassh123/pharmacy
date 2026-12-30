# CityCare Pharmacy

Responsive, compliance-oriented pharmacy & medical store website built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

## Pages
- `/` — Home (Hero, Trust Badges, About Pharmacy, Services, Licence Banner, Why Choose Us, Contact Strip)
- `/license-details` — Authorized Drug Licence information & certificate preview
- `/registration` (`/registered-pharmacists`) — Registered pharmacist details & PDF document cards
- `/pharmacy` — Store overview, services & everyday OTC/medical shop essentials (Nasal Inhaler, Cough Syrup, Digital Thermometer, Supplements)
- `/medicines` (`/products`) — Healthcare category grid & live searchable, filterable, paginated medicine stock table
- `/upload-prescription` — Mandatory prescription upload gateway for Schedule H/H1 medicines
- `/contact` — Store details, opening hours & enquiry form
- `/legal/*` — Privacy Policy, Terms & Conditions, Refunds, Shipping & Cold-Chain, Grievance Disclosures

## Getting Started
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run start
```

> Replace placeholder license numbers, pharmacist credentials, and contact info in `src/lib/pharmacyData.ts` before launching live.
