# E-Commerce Store

A full-featured online shopping app built with React. Browse products, add them to your cart, and checkout - all with a clean, responsive design.

## What's Inside

This is a complete e-commerce application with everything you'd expect from a modern online store:

- Browse products from a real API
- Search and filter by category
- Sort by price
- Add items to your shopping cart
- Cart persists even if you refresh the page
- Create an account and login with Firebase
- Protected checkout (you need to be logged in)
- Fully responsive - works great on mobile

The checkout is simulated (no real payments), but the flow is there to show how it would work.

## Tech Stack

Built with:
- **React 18** - The UI framework
- **Vite** - Super fast build tool
- **React Router** - For navigation
- **Firebase** - Handles user authentication
- **Platzi Fake Store API** - Product data
- **Context API** - State management (no Redux needed!)
- **CSS3** - Styling with Flexbox and Grid

## Getting Started

You'll need:
- Node.js (version 14 or newer)
- A Firebase account (free tier works fine)

### Quick Setup

**1. Install dependencies**
```bash
npm install
```

**2. Set up Firebase**

Head over to [Firebase Console](https://console.firebase.google.com/) and:
- Create a new project
- Enable Email/Password authentication (under Authentication > Sign-in method)
- Grab your config from Project Settings

**3. Add your Firebase credentials**

Create a `.env` file in the root folder:
```env
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

**4. Run it**
```bash
npm run dev
```

Open your browser to `http://localhost:3000` and you're good to go!

# Using the App

### Shopping
- Browse products on the home page
- Search for specific items
- Filter by category or sort by price
- Click any product to see more details
- Hit "Add to Cart" to add items

### Account & Checkout
- Sign up with any email and password (min 6 characters)
- Login to access checkout
- Fill out the checkout form and place your order
- Cart saves automatically, even if you close the browser

# Building for Production

```bash
npm run build
```

## Building for Production

```bash
npm run build
```

This creates a `dist/` folder with all your optimized files.

Want to preview it locally?
```bash
npm run preview
```

# Project Structure

```
src/
├── components/     # Reusable stuff (Navbar, ProductCard, etc.)
├── pages/          # Main pages (Home, Cart, Checkout, etc.)
├── context/        # Auth and Cart state management
├── services/       # API calls
├── config/         # Firebase setup
└── App.jsx         # Main app component
```

# Design

The app is mobile-first and fully responsive. I went with a clean blue color scheme:
- Primary blue (#2563eb)
- Success green for confirmations
- Smooth animations and hover effects throughout

It works great on phones, tablets, and desktops.

# Troubleshooting

**Firebase errors?**
- Double-check your `.env` file has the right credentials
- Make sure Email/Password auth is enabled in Firebase Console

**Products not loading?**
- Check your internet connection
- The API endpoint should be accessible: https://api.escuelajs.co/api/v1/products

**Cart not saving?**
- Make sure your browser allows localStorage
- Try clearing your cache

## Notes


Built it using React, Firebase, and the Platzi Fake Store API.

---
