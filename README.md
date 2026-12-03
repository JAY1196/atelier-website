# Atelier Interiors

A portfolio demonstration website for **Atelier Interiors**, a fictional Mumbai-based interior design studio. Built to showcase editorial layout, responsive typography, and interactive polish.

## Tech Stack
- **Vite + React** (`.jsx`)
- **Tailwind CSS** (`@tailwindcss/vite`)
- **React Router** (`/` and `/projects/:slug`)
- **Framer Motion** (restrained reveal-on-scroll and scroll-drawn timeline)
- **lucide-react** icons
- **@fontsource** self-hosted Cormorant Garamond & DM Sans
- **react-helmet-async** for per-page titles, meta descriptions, and Open Graph tags
- **sharp** for local WebP image optimization (`scripts/optimize-images.mjs`)
- **Web3Forms** for contact form submissions

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   Copy `.env.example` to `.env` and add your Web3Forms access key:
   ```bash
   cp .env.example .env
   ```
   ```env
   VITE_WEB3FORMS_KEY=your_web3forms_access_key_here
   ```

3. **Optimize local images (optional — pre-generated WebPs are included)**
   Place source images in `src/assets/raw/` and run:
   ```bash
   npm run optimize-images
   ```

4. **Run locally**
   ```bash
   npm run dev
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

## How the Contact Form Works
The enquiry form in the Contact section validates all fields on blur and submit (name, email, 7–15 digit phone number, service selection, and project details), includes a hidden honeypot field, and submits via `POST` to `https://api.web3forms.com/submit` using `VITE_WEB3FORMS_KEY`. A success confirmation is shown only after Web3Forms returns `success: true`, with an inline retry state on network or API errors.

## Demo Disclaimer
**This is a fictional portfolio demonstration website, not a real interior design studio.** All studio history, projects, locations, testimonials, and contact details (`studio@atelier-demo.example`, `+91 00000 00000`) are illustrative. Enquiries submitted through the contact form are received by the developer, not a real studio.
