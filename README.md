# TravelEase — Travel & Journey Booking Website

TravelEase is a complete, responsive React web application built for a third-year engineering mini-project. It lets users explore Indian tourist destinations, inspect curated holiday packages, register and log in, calculate trip costs automatically, book packages, view confirmation summaries, and manage or cancel bookings using `localStorage` persistence.

## Features

- **User Authentication (`localStorage`)**:
  - Registration with full validation (Full Name, Email, 10-digit Mobile, Password, Confirm Password, Gender).
  - Login with Remember Me support, show/hide password toggle, and interactive Forgot Password dialog.
  - Protected booking and My Bookings routes that redirect unauthenticated users to Login and return them after sign-in.
- **Homepage & Destinations**:
  - Full-bleed hero section with destination, travel date, and traveller count search bar.
  - 8 popular Indian destinations: Goa, Manali, Kashmir, Kerala, Jaipur, Ladakh, Shimla, and Andaman and Nicobar Islands.
  - Individual destination guide pages (`/destinations/:slug`) with highlights, best season, and matching packages.
- **Tour Packages & Package Details**:
  - Search, destination filter, and price/duration sorting.
  - Detailed package pages covering hotel info, meals, transport, places covered, and day-by-day itineraries.
- **Booking Form & Confirmation**:
  - Pre-filled user and package details with automatic cost calculation (`Package Price × Total Travellers`).
  - Unique booking ID generation (`TE-YYYY-XXXXX`), confirmation slip view, and print support.
  - Educational demo notice (no real payment processing).
- **My Bookings**:
  - Lists bookings for the currently logged-in account with status badges and a confirmation modal to cancel active bookings.
- **About Us & Contact Us**:
  - Agency overview, mission, core pillars, demo contact details, and validated inquiry form.

## Technology Stack

- React 19 & React Router DOM 7
- Vite 6
- Tailwind CSS 3
- Lucide React Icons
- Browser `localStorage` for user accounts, sessions, bookings, and inquiries

## Project Structure

```text
travelease/
├── index.html
├── netlify.toml
├── package.json
├── postcss.config.js
├── public/
│   └── _redirects
├── tailwind.config.js
├── vercel.json
├── vite.config.js
├── README.md
└── src/
    ├── components/
    │   ├── BrandLogo.jsx
    │   ├── ConfirmDialog.jsx
    │   ├── DestinationCard.jsx
    │   ├── Footer.jsx
    │   ├── Navbar.jsx
    │   ├── PackageCard.jsx
    │   ├── ProtectedRoute.jsx
    │   ├── ScrollToTop.jsx
    │   └── TravelImage.jsx
    ├── context/
    │   ├── AuthContext.jsx
    │   └── BookingContext.jsx
    ├── data/
    │   └── travelData.js
    ├── pages/
    │   ├── AboutPage.jsx
    │   ├── BookingConfirmationPage.jsx
    │   ├── BookingPage.jsx
    │   ├── ContactPage.jsx
    │   ├── DestinationDetailPage.jsx
    │   ├── DestinationsPage.jsx
    │   ├── HomePage.jsx
    │   ├── LoginPage.jsx
    │   ├── MyBookingsPage.jsx
    │   ├── NotFoundPage.jsx
    │   ├── PackageDetailsPage.jsx
    │   ├── PackagesPage.jsx
    │   └── RegisterPage.jsx
    ├── utils/
    │   └── storage.js
    ├── App.jsx
    ├── index.css
    └── main.jsx
```

## Installation & Running Locally

1. Navigate to the project folder:
   ```bash
   cd travelease
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the local URL shown in the terminal (usually `http://localhost:5173`).

### Production Build

```bash
npm run build
npm run preview
```

### Deployment (Vercel / Netlify)

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Environment variables:** None required
- SPA fallback routing is preconfigured via `vercel.json`, `netlify.toml`, and `public/_redirects`.
