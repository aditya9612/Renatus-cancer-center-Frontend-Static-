# Renatus Cancer Centre — Frontend Application

Production-ready React 19, TypeScript, Vite, and Tailwind CSS v4 frontend application for **Renatus Cancer Centre (Pune, Maharashtra)** (`https://renatuscentre.com`).

## Tech Stack
- **React 19 + TypeScript (Strict Mode)**
- **Vite 8** with route-level code splitting (`React.lazy` + `Suspense`) and manual vendor chunking
- **Tailwind CSS v4** (`@tailwindcss/vite` + CSS `@theme` design tokens)
- **React Hook Form + Zod** validation
- **Vitest + React Testing Library + Playwright + Axe-core**

## Verified Hospital Identity
- **Name:** Renatus Cancer Centre
- **Phone:** `9403319191`
- **Email:** `reception@renatuscentre.com`
- **Address:** Mitra Mandal Chowk, Saras Baug Road, Opposite Patil Plaza, Mitra Mandal Colony, Parvati Paytha, Pune, Maharashtra 411009
- **Confirmed Specialties:** Medical Oncologists, Breast Surgeons, Psychology, Nutritionists, Physiotherapy
- **Confirmed Care Pathways:** Medical Oncology, Breast Cancer Care, Breast Surgery, Cancer Prevention, Nutrition, Mental Health, Physiotherapy

## Stage A Backend-Ready Architecture
- `src/config/environment.ts` reads `VITE_API_BASE_URL`, `VITE_APPOINTMENT_ENDPOINT`, `VITE_CONTACT_ENDPOINT`, and `VITE_SITE_URL` (see `.env.example`).
- `src/services/api/client.ts`, `appointment.service.ts`, and `contact.service.ts` provide typed Fetch integration for the upcoming FastAPI backend.
- When `VITE_API_BASE_URL` or endpoint paths are not configured, forms run safely in honest frontend preview mode without generating fake appointment IDs or claiming data was saved, offering direct verified Phone, WhatsApp, and Email options.

## Scripts
```bash
npm install
npm run dev
npm run lint
npm run build
npm test
npm run test:e2e
```
