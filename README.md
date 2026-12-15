# Renatus Cancer Centre — Premium Frontend

Frontend-only React, TypeScript, Vite, and Tailwind CSS v4 web application for **Renatus Cancer Centre (Pune, Maharashtra)**.

## Tech Stack
- **React 19 + TypeScript (Strict Mode)**
- **Vite 8** with route-level code splitting (`React.lazy` + `Suspense`) and manual vendor chunking
- **Tailwind CSS v4** (`@tailwindcss/vite` + CSS `@theme` design tokens, plus typed reference tokens in `tailwind.config.ts`)
- **React Router DOM**, **Framer Motion**, **Swiper**, **Lucide React**
- **React Hook Form + Zod** validation

## Verified Hospital Identity Used
- **Name:** Renatus Cancer Centre
- **Phone:** `9403319191`
- **Email:** `reception@renatuscentre.com`
- **Address:** Mitra Mandal Chowk, Saras Baug Road, Opposite Patil Plaza, Mitra Mandal Colony, Parvati Paytha, Pune, Maharashtra 411009
- **Confirmed Treatment Categories:** Medical Oncology, Breast Cancer, Breast Surgery, Cancer Prevention, Nutrition, Mental Health, Physiotherapy
- **Confirmed Specialist Categories:** Medical Oncologists, Breast Surgeons, Nutritionists

## Frontend-Only Scope & Demo Markers
- No FastAPI backend, MySQL database, live payment gateway, or real appointment API is connected in this phase.
- `src/services/mockBookingService.ts` isolates future backend API submission boundaries and explicitly notifies users that form submissions are local frontend previews only.
- Sample doctor profiles, patient stories, blogs, events, and illustrative imagery are explicitly labelled in the UI until verified hospital content and official photography are supplied.
- No fabricated hospital statistics are displayed; Section 12 uses non-numeric verified care principles.

## Scripts
```bash
npm install
npm run dev
npm run build
npm run lint
npm run preview
```
